"""
Configuration and Environment Settings
"""

import os
from pydantic_settings import BaseSettings
from pydantic import Field


class Settings(BaseSettings):
    APP_NAME: str = "AI Real Estate Intelligence"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    
    # Database
    DATABASE_URL: str = Field(
        default="sqlite:///./house_price_ai.db",
        description="Database connection URL (SQLite or PostgreSQL)"
    )
    
    # JWT Security
    JWT_SECRET: str = "super-secret-ai-house-prediction-jwt-key-2026-production"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours
    
    # CORS
    FRONTEND_URL: str = "http://localhost:5173"
    
    # Generative AI API (Optional)
    AI_API_KEY: str = ""
    
    class Config:
        env_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env")
        extra = "ignore"


settings = Settings()
