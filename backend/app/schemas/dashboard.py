"""
Dashboard Analytics Schemas
"""

from typing import List, Optional, Dict, Any
from pydantic import BaseModel


class DashboardMetric(BaseModel):
    label: str
    value: str
    numeric_value: float
    change_text: Optional[str] = None
    icon: str


class PriceTrendPoint(BaseModel):
    date: str
    avg_price: float
    formatted_avg_price: str
    count: int
    median_price_lakhs: Optional[float] = None


class LocationDistributionPoint(BaseModel):
    location: str
    count: int
    avg_price_lakhs: float
    price_per_sqft: Optional[float] = None


class BhkAnalyticsPoint(BaseModel):
    bhk: str
    count: int
    avg_price_lakhs: float
    avg_area: int
    price_per_sqft: float


class FurnishingAnalyticsPoint(BaseModel):
    name: str
    count: int
    avg_price_lakhs: float
    percentage: float


class MarketSegmentPoint(BaseModel):
    name: str
    count: int
    percentage: float
    color: str


class AgeDepreciationPoint(BaseModel):
    age_bracket: str
    avg_price_lakhs: float
    retention_rate: float


class DashboardStats(BaseModel):
    total_predictions: int
    avg_predicted_price: float
    formatted_avg_price: str
    highest_predicted_price: float
    formatted_highest_price: str
    latest_prediction_price: Optional[float] = None
    formatted_latest_price: Optional[str] = None
    metrics_cards: List[DashboardMetric]
    price_trends: List[PriceTrendPoint]
    location_distribution: List[LocationDistributionPoint]
    bhk_distribution: List[BhkAnalyticsPoint] = []
    furnishing_distribution: List[FurnishingAnalyticsPoint] = []
    market_segments: List[MarketSegmentPoint] = []
    age_depreciation: List[AgeDepreciationPoint] = []
    recent_predictions: List[Dict[str, Any]]
