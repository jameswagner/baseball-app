import os
from openai import OpenAI
from models import Player
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

if not OPENAI_API_KEY:
    raise ValueError("OPENAI_API_KEY environment variable is not set")

client = OpenAI(api_key=OPENAI_API_KEY)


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
            f"Include their career highlights based on: {player.hits or 0} hits, "
            f"{player.home_runs or 0} home runs, {player.avg or 0.0:.3f} batting average, "
            f"and {player.rbi or 0} RBIs."
        )
        
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a baseball statistics expert who writes concise, engaging player descriptions."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=150,
            temperature=0.7
        )
        
        description = response.choices[0].message.content.strip()
        return description
        
    except Exception as e:
        raise Exception(f"Failed to generate player description: {str(e)}")

