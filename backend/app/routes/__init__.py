"""
Routes Package
"""

from app.routes.auth import router as auth_router
from app.routes.prediction import router as prediction_router
from app.routes.dashboard import router as dashboard_router
from app.routes.model import router as model_router
from app.routes.assistant import router as assistant_router
from app.routes.admin import router as admin_router

__all__ = [
    "auth_router",
    "prediction_router",
    "dashboard_router",
    "model_router",
    "assistant_router",
    "admin_router"
]
