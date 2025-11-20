"""Player Pydantic schemas"""
from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime


class PlayerResponse(BaseModel):
    id: int
    player_name: str
    position: Optional[str] = None
    games: Optional[int] = None
    at_bat: Optional[int] = None
    runs: Optional[int] = None
    hits: Optional[int] = None
    doubles: Optional[int] = None
    triples: Optional[int] = None
    home_runs: Optional[int] = None
    rbi: Optional[int] = None
    walks: Optional[int] = None
    strikeouts: Optional[int] = None
    stolen_bases: Optional[int] = None
    caught_stealing: Optional[int] = None
    avg: Optional[float] = None
    obp: Optional[float] = None
    slg: Optional[float] = None
    ops: Optional[float] = None
    description: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class DescriptionResponse(BaseModel):
    description: str


class PlayerUpdate(BaseModel):
    player_name: Optional[str] = None
    position: Optional[str] = None
    games: Optional[int] = None
    at_bat: Optional[int] = None
    runs: Optional[int] = None
    hits: Optional[int] = None
    doubles: Optional[int] = None
    triples: Optional[int] = None
    home_runs: Optional[int] = None
    rbi: Optional[int] = None
    walks: Optional[int] = None
    strikeouts: Optional[int] = None
    stolen_bases: Optional[int] = None
    caught_stealing: Optional[int] = None
    avg: Optional[float] = None
    obp: Optional[float] = None
    slg: Optional[float] = None
    ops: Optional[float] = None
    description: Optional[str] = None


class PaginatedPlayersResponse(BaseModel):
    players: List[PlayerResponse]
    total: int
    page: int
    page_size: int
    total_pages: int

