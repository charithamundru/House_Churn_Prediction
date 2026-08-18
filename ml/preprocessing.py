"""
Data Preprocessing & Transformation Pipeline for House Price ANN Model
Handles encoding, scaling, serialization, and real-time input vector preparation.
"""

import os
import json
import pickle
import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler

NUMERICAL_FEATURES = [
    "square_feet",
    "bedrooms",
    "bathrooms",
    "property_age",
    "distance_to_city",
    "parking_spaces",
    "floor_level",
    "total_floors",
    "amenities_score",
    "gated_community"
]

CATEGORICAL_FEATURES = {
    "location": [
        "Jubilee Hills",
        "Banjara Hills",
        "Hitec City",
        "Gachibowli",
        "Madhapur",
        "Financial District",
        "Kondapur",
        "Tellapur",
        "Manikonda",
        "Kukatpally",
        "Nallagandla",
        "Miyapur",
        "Begumpet",
        "Uppal",
        "Bachupally"
    ],
    "furnishing_status": ["Unfurnished", "Semi-Furnished", "Fully Furnished"],
    "facing": ["East", "North", "West", "South"]
}

TARGET_COLUMN = "price"


class DataPipeline:
    def __init__(self, artifacts_dir: str = None):
        if artifacts_dir is None:
            self.artifacts_dir = os.path.join(
                os.path.dirname(os.path.abspath(__file__)), "artifacts"
            )
        else:
            self.artifacts_dir = artifacts_dir
            
        os.makedirs(self.artifacts_dir, exist_ok=True)
        self.scaler = None
        self.feature_columns = None
        self.meta = {}

    def get_one_hot_columns(self):
        columns = list(NUMERICAL_FEATURES)
        for cat_col, values in CATEGORICAL_FEATURES.items():
            for val in values:
                columns.append(f"{cat_col}_{val}")
        return columns

    def fit_transform_dataframe(self, df: pd.DataFrame):
        df_clean = df.copy()
        
        # Outlier handling via IQR clipping on area and price
        for col in ["square_feet", "price"]:
            if col in df_clean.columns:
                q1 = df_clean[col].quantile(0.01)
                q99 = df_clean[col].quantile(0.99)
                df_clean[col] = np.clip(df_clean[col], q1, q99)

        # Scale numerical features
        self.scaler = StandardScaler()
        X_num = self.scaler.fit_transform(df_clean[NUMERICAL_FEATURES])
        
        # Process categoricals
        encoded_dfs = []
        for cat_col, values in CATEGORICAL_FEATURES.items():
            for val in values:
                col_name = f"{cat_col}_{val}"
                encoded_dfs.append(
                    (df_clean[cat_col].astype(str) == val).astype(float).rename(col_name)
                )
        
        X_cat = pd.concat(encoded_dfs, axis=1).values
        X_full = np.hstack([X_num, X_cat])
        
        self.feature_columns = self.get_one_hot_columns()
        
        # Store metadata
        self.meta = {
            "numerical_features": NUMERICAL_FEATURES,
            "categorical_features": CATEGORICAL_FEATURES,
            "feature_columns": self.feature_columns,
            "num_features": len(self.feature_columns),
            "target": TARGET_COLUMN,
            "locations": CATEGORICAL_FEATURES["location"],
            "furnishings": CATEGORICAL_FEATURES["furnishing_status"],
            "facings": CATEGORICAL_FEATURES["facing"]
        }
        
        y = df_clean[TARGET_COLUMN].values.astype(np.float32)
        return X_full.astype(np.float32), y

    def transform_single_input(self, input_dict: dict) -> np.ndarray:
        """Transforms a single dictionary input into the exact feature vector expected by the ANN."""
        if self.scaler is None or self.feature_columns is None:
            self.load_artifacts()
            
        # 1. Numerical array
        num_vals = []
        for feat in NUMERICAL_FEATURES:
            val = input_dict.get(feat, 0)
            num_vals.append(float(val))
            
        num_df = pd.DataFrame([num_vals], columns=NUMERICAL_FEATURES)
        scaled_num = self.scaler.transform(num_df)
        
        # 2. Categoricals
        cat_vals = []
        for cat_col, values in CATEGORICAL_FEATURES.items():
            input_val = str(input_dict.get(cat_col, values[0]))
            for val in values:
                cat_vals.append(1.0 if input_val == val else 0.0)
                
        cat_array = np.array([cat_vals])
        full_vector = np.hstack([scaled_num, cat_array]).astype(np.float32)
        return full_vector

    def save_artifacts(self):
        scaler_path = os.path.join(self.artifacts_dir, "scaler.pkl")
        meta_path = os.path.join(self.artifacts_dir, "feature_meta.json")
        
        with open(scaler_path, "wb") as f:
            pickle.dump(self.scaler, f)
            
        with open(meta_path, "w") as f:
            json.dump(self.meta, f, indent=2)
            
        print(f"Saved preprocessing artifacts to: {self.artifacts_dir}")

    def load_artifacts(self):
        scaler_path = os.path.join(self.artifacts_dir, "scaler.pkl")
        meta_path = os.path.join(self.artifacts_dir, "feature_meta.json")
        
        if not os.path.exists(scaler_path) or not os.path.exists(meta_path):
            raise FileNotFoundError(f"Artifacts not found in {self.artifacts_dir}. Train model first.")
            
        with open(scaler_path, "rb") as f:
            self.scaler = pickle.load(f)
            
        with open(meta_path, "r") as f:
            self.meta = json.load(f)
            
        self.feature_columns = self.meta["feature_columns"]
        return self
