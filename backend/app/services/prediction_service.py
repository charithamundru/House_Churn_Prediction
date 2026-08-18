"""
Prediction and Simulation Service
Integrates Multi-Algorithm ML/DL Inference Engine with Database Persistence & Analytics.
"""

import os
import sys
import json
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session

# Ensure ml package is in python path
current_dir = os.path.dirname(os.path.abspath(__file__))
project_root = os.path.abspath(os.path.join(current_dir, "..", "..", ".."))
if project_root not in sys.path:
    sys.path.insert(0, project_root)

import importlib
import ml.predict
importlib.reload(ml.predict)
from ml.predict import HousePricePredictor

from app.models.prediction import Prediction
from app.models.user_activity import UserActivity
from app.schemas.prediction import (
    PredictionInput, PredictionOutput, WhatIfRequest, WhatIfResponse,
    FeatureInfluencer, PriceRange, MarketGauge, AlgorithmComparisonItem,
    BestModelRecommendation, SelectedModelInfo
)


class PredictionService:
    def __init__(self):
        artifacts_dir = os.path.join(project_root, "ml", "artifacts")
        self.artifacts_dir = artifacts_dir
        self.predictor = HousePricePredictor(artifacts_dir=artifacts_dir)

    def get_predictor(self):
        if len(getattr(self.predictor, "dl_models", {})) < 4:
            import importlib
            import ml.predict
            importlib.reload(ml.predict)
            self.predictor = ml.predict.HousePricePredictor(artifacts_dir=self.artifacts_dir)
        return self.predictor

    def predict_and_save(
        self,
        property_input: PredictionInput,
        db: Optional[Session] = None,
        user_id: Optional[int] = None
    ) -> PredictionOutput:
        """Runs prediction with selected algorithm (12 DL & ML models), benchmarks all algorithms, and persists to DB."""
        input_dict = property_input.model_dump()
        model_id = input_dict.get("model_id") or "ann"
        
        predictor = self.get_predictor()
        print(f"Prediction requested with model_id: {model_id}. Total available models in predictor: {len(predictor.get_models_list())}")
        result = predictor.predict(input_dict, selected_model_id=model_id)
        
        prediction_id = None
        created_at = None
        
        if db is not None:
            try:
                db_record = Prediction(
                    user_id=user_id,
                    square_feet=input_dict["square_feet"],
                    bedrooms=input_dict["bedrooms"],
                    bathrooms=input_dict["bathrooms"],
                    property_age=input_dict["property_age"],
                    distance_to_city=input_dict["distance_to_city"],
                    location=input_dict["location"],
                    furnishing_status=input_dict.get("furnishing_status", "Semi-Furnished"),
                    parking_spaces=input_dict.get("parking_spaces", 1),
                    floor_level=input_dict.get("floor_level", 4),
                    total_floors=input_dict.get("total_floors", 14),
                    amenities_score=input_dict.get("amenities_score", 7),
                    facing=input_dict.get("facing", "East"),
                    gated_community=input_dict.get("gated_community", 1),
                    predicted_price=result["predicted_price"],
                    confidence_score=result["confidence_score"],
                    price_low=result["price_range"]["low"],
                    price_high=result["price_range"]["high"],
                    market_gauge_position=result["market_gauge"]["position"],
                    explainability_json=json.dumps(result["influencers"])
                )
                db.add(db_record)
                db.commit()
                db.refresh(db_record)
                prediction_id = db_record.id
                created_at = db_record.created_at
                
                # Log user activity
                if user_id:
                    act = UserActivity(
                        user_id=user_id,
                        activity_type="prediction",
                        description=f"Valuated {input_dict['bedrooms']}BHK property in {input_dict['location']} for {result['formatted_price']} using {result['selected_model']['name']}"
                    )
                    db.add(act)
                    db.commit()
            except Exception as e:
                print(f"Warning during db log: {e}")

        # Transform influencers
        influencer_objs = [
            FeatureInfluencer(
                feature=inf["factor"],
                impact_percentage=inf["percentage"],
                direction=inf["direction"],
                impact_level="High" if inf["percentage"] > 20 else ("Medium" if inf["percentage"] > 5 else "Low"),
                description=inf["description"]
            )
            for inf in result["influencers"]
        ]

        # Algorithm comparison items
        algo_items = [
            AlgorithmComparisonItem(
                model_id=m["model_id"],
                model_name=m["model_name"],
                short_name=m["short_name"],
                model_type=m["model_type"],
                badge=m["badge"],
                icon=m["icon"],
                predicted_price=m["predicted_price"],
                formatted_price=m["formatted_price"],
                price_crores=m["price_crores"],
                price_lakhs=m["price_lakhs"],
                accuracy_pct=m["accuracy_pct"],
                mae_lakhs=m["mae_lakhs"],
                latency_ms=m["latency_ms"],
                is_selected=m["is_selected"],
                is_best=m["is_best"],
                delta_vs_selected_lakhs=m["delta_vs_selected_lakhs"],
                delta_vs_selected_pct=m["delta_vs_selected_pct"],
                rating=m["rating"]
            )
            for m in result.get("algorithm_comparison", [])
        ]

        best_model_obj = None
        if "best_model_recommendation" in result:
            bm = result["best_model_recommendation"]
            best_model_obj = BestModelRecommendation(
                id=bm["id"],
                name=bm["name"],
                accuracy_pct=bm["accuracy_pct"],
                reason=bm["reason"],
                price_formatted=bm["price_formatted"]
            )

        selected_model_obj = None
        if "selected_model" in result:
            sm = result["selected_model"]
            selected_model_obj = SelectedModelInfo(
                id=sm["id"],
                name=sm["name"],
                type=sm["type"],
                accuracy_pct=sm["accuracy_pct"],
                mae_lakhs=sm["mae_lakhs"],
                latency_ms=sm.get("latency_ms", 0.1),
                is_best=sm.get("is_best", False)
            )

        return PredictionOutput(
            id=prediction_id,
            predicted_price=result["predicted_price"],
            predicted_price_lakhs=result["predicted_price_lakhs"],
            predicted_price_crores=result["predicted_price_crores"],
            formatted_price=result["formatted_price"],
            formatted_usd=result.get("formatted_usd"),
            price_per_sqft=result.get("price_per_sqft"),
            confidence_score=result["confidence_score"],
            selected_model=selected_model_obj,
            best_model_recommendation=best_model_obj,
            algorithm_comparison=algo_items,
            price_range=PriceRange(
                low=result["price_range"]["low"],
                high=result["price_range"]["high"],
                formatted_range=result["price_range"]["formatted_range"]
            ),
            market_gauge=MarketGauge(
                rate_per_sqft=result["price_per_sqft"],
                benchmark_rate_per_sqft=9500,
                position=result["market_gauge"]["position"],
                badge=result["market_gauge"]["badge_color"],
                gauge_score=result["market_gauge"]["percentage_score"],
                price_to_market_ratio=round(result["price_per_sqft"] / 9500.0, 2)
            ),
            influencers=influencer_objs,
            ai_explanation=result["summary"],
            property_summary=input_dict,
            created_at=created_at
        )

    def simulate_what_if(self, what_if_req: WhatIfRequest) -> WhatIfResponse:
        """Computes marginal delta between base and modified property specifications."""
        base_pred = self.predict_and_save(what_if_req.base_property)
        mod_pred = self.predict_and_save(what_if_req.modified_property)
        
        delta = mod_pred.predicted_price - base_pred.predicted_price
        delta_lakhs = round(delta / 100000.0, 2)
        delta_pct = round((delta / max(1.0, base_pred.predicted_price)) * 100.0, 2)
        
        is_inc = delta >= 0
        formatted_delta = f"{'+' if is_inc else ''}{self.predictor.format_currency(abs(delta))}"
        
        # Summary
        if abs(delta_lakhs) < 0.5:
            insight = "Minor adjustment with negligible price change."
        elif is_inc:
            insight = f"Modifications yield an estimated equity gain of {formatted_delta} (+{delta_pct}%)."
        else:
            insight = f"Modifications reduce estimated property valuation by {formatted_delta} ({delta_pct}%)."
            
        return WhatIfResponse(
            base_prediction=base_pred,
            modified_prediction=mod_pred,
            price_delta=round(delta),
            price_delta_lakhs=delta_lakhs,
            price_delta_percentage=delta_pct,
            formatted_delta=formatted_delta,
            is_increase=is_inc,
            summary_insight=insight
        )


prediction_service = PredictionService()
