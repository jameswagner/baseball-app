"""Application configuration"""
import os
from typing import List
from dotenv import load_dotenv

load_dotenv()


class Settings:
    """Application settings"""
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "")
    
    # OpenAI/LLM Configuration
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    OPENAI_MODEL: str = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
    OPENAI_MAX_TOKENS: int = int(os.getenv("OPENAI_MAX_TOKENS", "150"))
    OPENAI_TEMPERATURE: float = float(os.getenv("OPENAI_TEMPERATURE", "0.7"))
    OPENAI_SYSTEM_MESSAGE: str = os.getenv(
        "OPENAI_SYSTEM_MESSAGE",
        "You are a baseball statistics expert who writes concise, engaging player descriptions."
    )
    
    # External API Configuration
    BASEBALL_API_URL: str = os.getenv(
        "BASEBALL_API_URL",
        "https://api.hirefraction.com/api/test/baseball"
    )
    
    # CORS Configuration
    CORS_ORIGINS: List[str] = os.getenv(
        "CORS_ORIGINS",
        "http://localhost:3000,http://localhost:5173"
    ).split(",")
    
    # API Configuration
    DEFAULT_SORT_FIELD: str = os.getenv("DEFAULT_SORT_FIELD", "hits")
    DEFAULT_SORT_ORDER: str = os.getenv("DEFAULT_SORT_ORDER", "desc")
    DEFAULT_PAGE_SIZE: int = int(os.getenv("DEFAULT_PAGE_SIZE", "25"))
    
    # Valid sortable fields (all numeric/string fields except id, created_at, description)
    VALID_SORT_FIELDS: List[str] = [
        "player_name", "position", "games", "at_bat", "runs", "hits",
        "doubles", "triples", "home_runs", "rbi", "walks", "strikeouts",
        "stolen_bases", "caught_stealing", "avg", "obp", "slg", "ops"
    ]

    @property
    def database_url(self) -> str:
        if not self.DATABASE_URL:
            raise ValueError("DATABASE_URL environment variable is not set")
        return self.DATABASE_URL

    @property
    def openai_api_key(self) -> str:
        if not self.OPENAI_API_KEY:
            raise ValueError("OPENAI_API_KEY environment variable is not set")
        return self.OPENAI_API_KEY


settings = Settings()

