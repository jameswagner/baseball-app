"""API route modules"""
from fastapi import APIRouter
from app.api.routes import health, players, seed

api_router = APIRouter()

api_router.include_router(health.router, tags=["health"])
api_router.include_router(seed.router, tags=["players"])
api_router.include_router(players.router, prefix="/players", tags=["players"])

