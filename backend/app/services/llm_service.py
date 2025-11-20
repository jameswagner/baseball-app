"""LLM service for generating player descriptions"""
from openai import OpenAI
from app.models.player import Player
from app.core.config import settings

client = OpenAI(api_key=settings.openai_api_key)


def generate_player_description(player: Player) -> str:
    """
    Generate a 2-3 sentence description for a baseball player using OpenAI.
    
    Args:
        player: Player SQLAlchemy model instance
        
    Returns:
        Generated description text
        
    Raises:
        Exception: If API call fails
    """
    try:
        prompt = (
            f"Generate a 2-3 sentence description for baseball player {player.player_name} "
            f"who plays {player.position or 'an unknown position'}. "
            f"Use your own knowledge of the player together with their career highlights based on: "
            f"{player.hits or 0} hits, {player.home_runs or 0} home runs, {player.avg or 0.0:.3f} batting average, "
            f"and {player.rbi or 0} RBIs."
        )
        
        response = client.chat.completions.create(
            model=settings.OPENAI_MODEL,
            messages=[
                {"role": "system", "content": settings.OPENAI_SYSTEM_MESSAGE},
                {"role": "user", "content": prompt}
            ],
            max_tokens=settings.OPENAI_MAX_TOKENS,
            temperature=settings.OPENAI_TEMPERATURE
        )
        
        description = response.choices[0].message.content.strip()
        return description
        
    except Exception as e:
        raise Exception(f"Failed to generate player description: {str(e)}")

