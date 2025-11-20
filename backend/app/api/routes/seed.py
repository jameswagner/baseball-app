"""Seed data endpoint"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.player import Player
from app.services.api_client import fetch_baseball_data

router = APIRouter()


@router.post("/seed-data")
async def seed_data(db: Session = Depends(get_db)):
    """Seed the database with baseball player data from the API"""
    try:
        # Fetch data from API
        api_data = fetch_baseball_data()
        
        if api_data is None:
            raise HTTPException(status_code=500, detail="Failed to fetch data from API")
        
        if not isinstance(api_data, list):
            raise HTTPException(status_code=500, detail="API returned invalid data format")
        
        # Delete all existing players
        db.query(Player).delete()
        db.commit()
        
        # Map API response to Player model
        players = []
        for player_dict in api_data:
            player = Player(
                player_name=player_dict.get("Player name"),
                position=player_dict.get("position"),
                games=player_dict.get("Games"),
                at_bat=player_dict.get("At-bat"),
                runs=player_dict.get("Runs"),
                hits=player_dict.get("Hits"),
                doubles=player_dict.get("Double (2B)"),
                triples=player_dict.get("third baseman"),
                home_runs=player_dict.get("home run"),
                rbi=player_dict.get("run batted in"),
                walks=player_dict.get("a walk"),
                strikeouts=player_dict.get("Strikeouts"),
                stolen_bases=player_dict.get("stolen base"),
                caught_stealing=player_dict.get("Caught stealing"),
                avg=player_dict.get("AVG"),
                obp=player_dict.get("On-base Percentage"),
                slg=player_dict.get("Slugging Percentage"),
                ops=player_dict.get("On-base Plus Slugging"),
            )
            players.append(player)
        
        # Bulk insert
        db.add_all(players)
        db.commit()
        
        return {"message": f"Seeded {len(players)} players", "count": len(players)}
    
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error seeding data: {str(e)}")

