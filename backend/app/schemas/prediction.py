"""
Prediction and Valuation Data Schemas
"""

from typing import List, Optional, Dict, Any
from datetime import datetime
from pydantic import BaseModel, Field


class PredictionInput(BaseModel):
    square_feet: int = Field(..., ge=300, le=15000, description="Total super built-up area in sq.ft", examples=[1650])
    bedrooms: int = Field(..., ge=1, le=10, description="Number of bedrooms (BHK)", examples=[3])
    bathrooms: int = Field(..., ge=1, le=10, description="Number of bathrooms", examples=[2])
    property_age: float = Field(..., ge=0, le=80, description="Age of property in years", examples=[3.5])
    distance_to_city: float = Field(..., ge=0.1, le=60.0, description="Distance to city centre/IT hub in km", examples=[8.5])
    location: str = Field(..., description="Property micro-market/locality", examples=["Hitec City"])
    
    # Algorithm Selection
    model_id: Optional[str] = Field(default="ann", description="ann | gradient_boosting | random_forest | svr | ridge | decision_tree | knn")
    
    # Optional Attributes
    furnishing_status: Optional[str] = Field(default="Semi-Furnished", description="Unfurnished | Semi-Furnished | Fully Furnished")
    parking_spaces: Optional[int] = Field(default=1, ge=0, le=5)
    floor_level: Optional[int] = Field(default=4, ge=1, le=60)
    total_floors: Optional[int] = Field(default=14, ge=1, le=60)
    amenities_score: Optional[int] = Field(default=7, ge=1, le=10)
    facing: Optional[str] = Field(default="East", description="East | West | North | South")
    gated_community: Optional[int] = Field(default=1, ge=0, le=1)


class FeatureInfluencer(BaseModel):
    feature: str
    impact_percentage: float
    direction: str  # positive | negative | neutral
    impact_level: str  # High | Medium | Low
    description: str


class PriceRange(BaseModel):
    low: float
    high: float
    formatted_range: str


class MarketGauge(BaseModel):
    rate_per_sqft: float
    benchmark_rate_per_sqft: float
    position: str  # Value Segment | Fair Market Value | Premium Tier
    badge: str
    gauge_score: float  # 0 to 100
    price_to_market_ratio: float


class AlgorithmComparisonItem(BaseModel):
    model_id: str
    model_name: str
    short_name: str
    category: Optional[str] = None
    model_type: str
    badge: str
    icon: str
    predicted_price: float
    formatted_price: str
    price_crores: float
    price_lakhs: float
    accuracy_pct: float
    mae_lakhs: float
    latency_ms: float
    is_selected: bool
    is_best: bool
    delta_vs_selected_lakhs: float
    delta_vs_selected_pct: float
    rating: str


class SelectedModelInfo(BaseModel):
    id: str
    name: str
    type: str
    accuracy_pct: float
    mae_lakhs: float
    latency_ms: float
    is_best: bool


class BestModelRecommendation(BaseModel):
    id: str
    name: str
    accuracy_pct: float
    reason: str
    price_formatted: str


class PredictionOutput(BaseModel):
    id: Optional[int] = None
    predicted_price: float
    predicted_price_lakhs: float
    predicted_price_crores: float
    formatted_price: str
    formatted_usd: Optional[str] = None
    price_per_sqft: Optional[float] = None
    confidence_score: float
    selected_model: Optional[SelectedModelInfo] = None
    best_model_recommendation: Optional[BestModelRecommendation] = None
    algorithm_comparison: Optional[List[AlgorithmComparisonItem]] = []
    price_range: PriceRange
    market_gauge: MarketGauge
    influencers: List[FeatureInfluencer]
    ai_explanation: str
    property_summary: Dict[str, Any]
    created_at: Optional[datetime] = None


class WhatIfRequest(BaseModel):
    base_property: PredictionInput
    modified_property: PredictionInput


class WhatIfResponse(BaseModel):
    base_prediction: PredictionOutput
    modified_prediction: PredictionOutput
    price_delta: float
    price_delta_lakhs: float
    price_delta_percentage: float
    formatted_delta: str
    is_increase: bool
    summary_insight: str


class CompareRequest(BaseModel):
    prediction_ids: Optional[List[int]] = None
    properties: Optional[List[PredictionInput]] = None


class CompareResponse(BaseModel):
    comparison_items: List[PredictionOutput]
    best_value_property_id: Optional[int] = None
    lowest_rate_per_sqft_location: Optional[str] = None
    summary_comparison: str


class PredictionHistoryItem(BaseModel):
    id: int
    square_feet: int
    bedrooms: int
    bathrooms: int
    property_age: float
    distance_to_city: float
    location: str
    predicted_price: float
    formatted_price: str
    confidence_score: float
    price_low: float
    price_high: float
    market_gauge_position: str
    created_at: datetime

    class Config:
        from_attributes = True
