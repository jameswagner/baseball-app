"""Player database model"""
from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from sqlalchemy.sql import func
from app.core.database import Base


class Player(Base):
    __tablename__ = "players"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    player_name = Column(String, nullable=False)
    position = Column(String, nullable=True)
    games = Column(Integer, nullable=True)
    at_bat = Column(Integer, nullable=True)
    runs = Column(Integer, nullable=True)
    hits = Column(Integer, nullable=True)  # IMPORTANT: used for sorting
    doubles = Column(Integer, nullable=True)
    triples = Column(Integer, nullable=True)
    home_runs = Column(Integer, nullable=True)  # IMPORTANT: used for sorting
    rbi = Column(Integer, nullable=True)
    walks = Column(Integer, nullable=True)
    strikeouts = Column(Integer, nullable=True)
    stolen_bases = Column(Integer, nullable=True)
    caught_stealing = Column(Integer, nullable=True)
    avg = Column(Float, nullable=True)
    obp = Column(Float, nullable=True)
    slg = Column(Float, nullable=True)
    ops = Column(Float, nullable=True)
    description = Column(Text, nullable=True)  # for LLM-generated descriptions
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    def __repr__(self):
        return f"<Player(id={self.id}, player_name='{self.player_name}', position='{self.position}', hits={self.hits}, home_runs={self.home_runs})>"

