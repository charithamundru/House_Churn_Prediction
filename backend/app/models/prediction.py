"""
Prediction Record Database Model
"""

from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.database import Base


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    
    # Core Property Inputs
    square_feet = Column(Integer, nullable=False)
    bedrooms = Column(Integer, nullable=False)
    bathrooms = Column(Integer, nullable=False)
    property_age = Column(Float, nullable=False)
    distance_to_city = Column(Float, nullable=False)
    location = Column(String(100), nullable=False)
    
    # Additional Complementary Features
    furnishing_status = Column(String(50), default="Semi-Furnished", nullable=False)
    parking_spaces = Column(Integer, default=1, nullable=False)
    floor_level = Column(Integer, default=4, nullable=False)
    total_floors = Column(Integer, default=14, nullable=False)
    amenities_score = Column(Integer, default=7, nullable=False)
    facing = Column(String(20), default="East", nullable=False)
    gated_community = Column(Integer, default=1, nullable=False)
    
    # ANN Prediction Outputs
    predicted_price = Column(Float, nullable=False)
    confidence_score = Column(Float, nullable=False)
    price_low = Column(Float, nullable=False)
    price_high = Column(Float, nullable=False)
    market_gauge_position = Column(String(50), default="Fair Market Value")
    explainability_json = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)

    # Relationships
    user = relationship("User", back_populates="predictions")
