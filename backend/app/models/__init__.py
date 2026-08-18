"""
Models Package
"""

from app.models.user import User
from app.models.prediction import Prediction
from app.models.user_activity import UserActivity

__all__ = ["User", "Prediction", "UserActivity"]
