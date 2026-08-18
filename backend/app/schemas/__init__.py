"""
Schemas Package
"""

from app.schemas.auth import UserRegister, UserLogin, UserOut, TokenResponse, PasswordUpdate
from app.schemas.prediction import (
    PredictionInput, PredictionOutput, FeatureInfluencer,
    PriceRange, MarketGauge, WhatIfRequest, WhatIfResponse,
    CompareRequest, PredictionHistoryItem
)
from app.schemas.dashboard import DashboardStats, DashboardMetric, PriceTrendPoint, LocationDistributionPoint
from app.schemas.assistant import AssistantChatRequest, AssistantChatResponse, ChatMessage, SuggestedAction

__all__ = [
    "UserRegister", "UserLogin", "UserOut", "TokenResponse", "PasswordUpdate",
    "PredictionInput", "PredictionOutput", "FeatureInfluencer", "PriceRange",
    "MarketGauge", "WhatIfRequest", "WhatIfResponse", "CompareRequest", "PredictionHistoryItem",
    "DashboardStats", "DashboardMetric", "PriceTrendPoint", "LocationDistributionPoint",
    "AssistantChatRequest", "AssistantChatResponse", "ChatMessage", "SuggestedAction"
]
