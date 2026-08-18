"""
Prediction and Valuation API Endpoints
"""

import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.database import get_db
from app.models.user import User
from app.models.prediction import Prediction
from app.schemas.prediction import (
    PredictionInput, PredictionOutput, WhatIfRequest, WhatIfResponse,
    CompareRequest, PredictionHistoryItem
)
from app.auth.dependencies import get_current_user, get_optional_current_user
from app.services.prediction_service import prediction_service
from app.services.report_service import generate_property_pdf_report
from ml.data.generate_data import LOCATION_PROFILES

router = APIRouter(prefix="/api", tags=["Predictions & Valuation"])


@router.post("/predict", response_model=PredictionOutput)
def predict_house_price(
    property_in: PredictionInput,
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Session = Depends(get_db)
):
    """
    Primary House Price Prediction Endpoint.
    Transforms input features, evaluates via Deep ANN model, logs to database,
    and returns comprehensive explainability analytics.
    """
    user_id = current_user.id if current_user else None
    try:
        prediction_result = prediction_service.predict_and_save(
            property_in, db=db, user_id=user_id
        )
        return prediction_result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred during ANN inference: {str(e)}"
        )


@router.post("/predict/what-if", response_model=WhatIfResponse)
def simulate_what_if_scenario(what_if_in: WhatIfRequest):
    """
    Live What-If Simulation Endpoint.
    Compares baseline property against adjusted parameter variations.
    """
    try:
        return prediction_service.simulate_what_if(what_if_in)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"What-If simulation failed: {str(e)}"
        )


@router.post("/predict/compare")
def compare_properties(
    compare_in: CompareRequest,
    current_user: Optional[User] = Depends(get_optional_current_user),
    db: Session = Depends(get_db)
):
    """
    Multi-Property Comparison Matrix.
    Accepts prediction IDs or raw property specs and generates a side-by-side comparison.
    """
    comparison_results = []
    
    # By ID
    if compare_in.prediction_ids:
        for pid in compare_in.prediction_ids:
            record = db.query(Prediction).filter(Prediction.id == pid).first()
            if record:
                # Convert record to dictionary
                prop_dict = {
                    "square_feet": record.square_feet,
                    "bedrooms": record.bedrooms,
                    "bathrooms": record.bathrooms,
                    "property_age": record.property_age,
                    "distance_to_city": record.distance_to_city,
                    "location": record.location,
                    "furnishing_status": record.furnishing_status,
                    "parking_spaces": record.parking_spaces,
                    "floor_level": record.floor_level,
                    "total_floors": record.total_floors,
                    "amenities_score": record.amenities_score,
                    "facing": record.facing,
                    "gated_community": record.gated_community
                }
                res = prediction_service.predictor.predict(prop_dict)
                res["id"] = record.id
                res["created_at"] = record.created_at.isoformat()
                comparison_results.append(res)

    # By raw property objects
    elif compare_in.properties:
        for prop in compare_in.properties:
            res = prediction_service.predict_and_save(prop, db=None)
            comparison_results.append(res.model_dump())
            
    return {"comparisons": comparison_results}


@router.get("/predictions", response_model=List[PredictionHistoryItem])
def get_user_predictions(
    limit: int = Query(50, ge=1, le=200),
    skip: int = Query(0, ge=0),
    location: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieves paginated prediction history for the authenticated user."""
    query = db.query(Prediction).filter(Prediction.user_id == current_user.id)
    if location:
        query = query.filter(Prediction.location.ilike(f"%{location}%"))
        
    records = query.order_by(desc(Prediction.created_at)).offset(skip).limit(limit).all()
    
    output = []
    for r in records:
        output.append(PredictionHistoryItem(
            id=r.id,
            user_id=r.user_id,
            square_feet=r.square_feet,
            bedrooms=r.bedrooms,
            bathrooms=r.bathrooms,
            property_age=r.property_age,
            distance_to_city=r.distance_to_city,
            location=r.location,
            furnishing_status=r.furnishing_status,
            predicted_price=r.predicted_price,
            formatted_price=prediction_service.predictor.format_currency(r.predicted_price),
            confidence_score=r.confidence_score,
            market_gauge_position=r.market_gauge_position,
            created_at=r.created_at
        ))
    return output


@router.get("/predictions/{prediction_id}")
def get_prediction_detail(
    prediction_id: int,
    db: Session = Depends(get_db)
):
    """Retrieves comprehensive prediction record by ID."""
    record = db.query(Prediction).filter(Prediction.id == prediction_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Prediction record not found.")
        
    prop_dict = {
        "square_feet": record.square_feet,
        "bedrooms": record.bedrooms,
        "bathrooms": record.bathrooms,
        "property_age": record.property_age,
        "distance_to_city": record.distance_to_city,
        "location": record.location,
        "furnishing_status": record.furnishing_status,
        "parking_spaces": record.parking_spaces,
        "floor_level": record.floor_level,
        "total_floors": record.total_floors,
        "amenities_score": record.amenities_score,
        "facing": record.facing,
        "gated_community": record.gated_community
    }
    res = prediction_service.predictor.predict(prop_dict)
    res["id"] = record.id
    res["created_at"] = record.created_at.isoformat()
    return res


@router.delete("/predictions/{prediction_id}")
def delete_prediction(
    prediction_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Deletes a prediction record from history."""
    record = db.query(Prediction).filter(
        Prediction.id == prediction_id,
        Prediction.user_id == current_user.id
    ).first()
    if not record:
        raise HTTPException(status_code=404, detail="Prediction not found or access unauthorized.")
        
    db.delete(record)
    db.commit()
    return {"message": "Prediction deleted successfully.", "id": prediction_id}


@router.get("/predictions/{prediction_id}/report")
def download_pdf_report(
    prediction_id: int,
    db: Session = Depends(get_db)
):
    """Generates and downloads a branded PDF valuation certificate for a prediction ID."""
    record = db.query(Prediction).filter(Prediction.id == prediction_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Prediction record not found.")
        
    prop_dict = {
        "square_feet": record.square_feet,
        "bedrooms": record.bedrooms,
        "bathrooms": record.bathrooms,
        "property_age": record.property_age,
        "distance_to_city": record.distance_to_city,
        "location": record.location,
        "furnishing_status": record.furnishing_status,
        "parking_spaces": record.parking_spaces,
        "floor_level": record.floor_level,
        "total_floors": record.total_floors,
        "amenities_score": record.amenities_score,
        "facing": record.facing,
        "gated_community": record.gated_community
    }
    prediction_payload = prediction_service.predictor.predict(prop_dict)
    
    pdf_buffer = generate_property_pdf_report(prediction_payload)
    filename = f"Property_Valuation_Certificate_#{prediction_id}.pdf"
    
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )


@router.post("/predictions/report-direct")
def download_direct_pdf_report(property_in: PredictionInput):
    """Generates PDF directly from current unsaved prediction form."""
    input_dict = property_in.model_dump()
    model_id = input_dict.get("model_id") or "ann"
    prediction_payload = prediction_service.get_predictor().predict(input_dict, selected_model_id=model_id)
    if "property_summary" not in prediction_payload:
        prediction_payload["property_summary"] = input_dict
    
    pdf_buffer = generate_property_pdf_report(prediction_payload)
    loc_clean = input_dict.get("location", "Property").replace(" ", "_")
    filename = f"Property_Valuation_Certificate_{loc_clean}.pdf"
    
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )


@router.get("/locations")
def list_locations():
    """Returns available micro-markets with baseline benchmarks and characteristics."""
    locations_list = []
    for loc_name, profile in LOCATION_PROFILES.items():
        locations_list.append({
            "name": loc_name,
            "base_rate_sqft": profile["base_rate"],
            "formatted_base_rate": f"₹{profile['base_rate']:,}/sq.ft",
            "tier": profile["tier"],
            "avg_distance_km": profile["avg_dist"]
        })
    return {"locations": locations_list}
