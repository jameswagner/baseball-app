"""Player-related API endpoints"""
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import asc, desc
from typing import Literal, Optional
from math import ceil

from app.core.database import get_db
from app.core.config import settings
from app.models.player import Player
from app.schemas.player import (
    PlayerResponse, 
    DescriptionResponse, 
    PlayerUpdate,
    PaginatedPlayersResponse
)
from app.services.llm_service import generate_player_description

router = APIRouter()


@router.get("/", response_model=PaginatedPlayersResponse)
async def get_players(
    page: int = Query(default=1, ge=1, description="Page number (1-indexed)"),
    page_size: str = Query(
        default="25",
        description="Items per page: 10, 25, 50, or 'all'"
    ),
    sort_by: str = Query(
        default=settings.DEFAULT_SORT_FIELD,
        description=f"Sort by field: {', '.join(settings.VALID_SORT_FIELDS)}"
    ),
    sort_order: Literal["asc", "desc"] = Query(
        default=settings.DEFAULT_SORT_ORDER,
        description="Sort order: 'asc' or 'desc'"
    ),
    db: Session = Depends(get_db)
) -> PaginatedPlayersResponse:
    """Get players with pagination and sorting"""
    try:
        # Validate sort field
        valid_sort_fields = set(settings.VALID_SORT_FIELDS)
        if sort_by not in valid_sort_fields:
            sort_by = settings.DEFAULT_SORT_FIELD
        
        # Get the sort column attribute
        sort_column = getattr(Player, sort_by)
        
        # Determine sort direction
        sort_func = desc if sort_order == "desc" else asc
        
        # Build base query
        query = db.query(Player).order_by(sort_func(sort_column))
        
        # Get total count
        total = query.count()
        
        # Handle pagination
        page_size_int: Optional[int] = None
        if page_size.lower() != "all":
            try:
                page_size_int = int(page_size)
                if page_size_int not in [10, 25, 50]:
                    page_size_int = settings.DEFAULT_PAGE_SIZE
            except ValueError:
                page_size_int = settings.DEFAULT_PAGE_SIZE
        
        # Apply pagination if not "all"
        if page_size_int is not None:
            offset = (page - 1) * page_size_int
            query = query.offset(offset).limit(page_size_int)
            total_pages = ceil(total / page_size_int) if total > 0 else 1
        else:
            total_pages = 1
        
        # Execute query
        players = query.all()
        
        return PaginatedPlayersResponse(
            players=players,
            total=total,
            page=page,
            page_size=page_size_int if page_size_int is not None else total,
            total_pages=total_pages
        )
    
    except AttributeError as e:
        raise HTTPException(status_code=400, detail=f"Invalid sort field: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching players: {str(e)}")


@router.get("/{id}/description", response_model=DescriptionResponse)
async def get_player_description(
    id: int,
    db: Session = Depends(get_db)
) -> DescriptionResponse:
    """Get or generate a description for a player by ID"""
    try:
        # Query the player by id
        player = db.query(Player).filter(Player.id == id).first()
        
        if not player:
            raise HTTPException(status_code=404, detail=f"Player with id {id} not found")
        
        # Check if description already exists
        if player.description and player.description.strip():
            return DescriptionResponse(description=player.description)
        
        # Generate description using LLM
        try:
            generated_description = generate_player_description(player)
            
            # Save the generated description to the database
            player.description = generated_description
            db.commit()
            db.refresh(player)
            
            return DescriptionResponse(description=player.description)
            
        except Exception as llm_error:
            # Rollback any database changes
            db.rollback()
            raise HTTPException(
                status_code=500,
                detail=f"Failed to generate player description: {str(llm_error)}"
            )
    
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error fetching player description: {str(e)}")


@router.put("/{id}", response_model=PlayerResponse)
async def update_player(
    id: int,
    player_update: PlayerUpdate,
    db: Session = Depends(get_db)
) -> PlayerResponse:
    """Update a player by ID"""
    try:
        # Query the player by id
        player = db.query(Player).filter(Player.id == id).first()
        
        if not player:
            raise HTTPException(status_code=404, detail=f"Player with id {id} not found")
        
        # Update only fields that are provided (not None)
        update_data = player_update.model_dump(exclude_unset=True)
        
        for field, value in update_data.items():
            if value is not None:
                setattr(player, field, value)
        
        # Commit to database
        db.commit()
        db.refresh(player)
        
        return player
    
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error updating player: {str(e)}")

