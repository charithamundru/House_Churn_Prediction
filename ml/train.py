"""
Training Script for ANN House Price Prediction Model
Performs full pipeline: Data validation, preprocessing, model training,
validation, evaluation against test data, feature importance calculation,
and serializing artifacts.
"""

import os
import json
import time
import numpy as np
import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error

from preprocessing import DataPipeline
from model import build_ann_model

PRICE_UNIT_SCALE = 100000.0  # Scale target price to Lakhs (100,000 INR) for numerical stability


def train_pipeline():
    print("=" * 60)
    print("STARTING ANN MODEL TRAINING PIPELINE")
    print("=" * 60)
    
    current_dir = os.path.dirname(os.path.abspath(__file__))
    data_path = os.path.join(current_dir, "data", "house_data.csv")
    artifacts_dir = os.path.join(current_dir, "artifacts")
    os.makedirs(artifacts_dir, exist_ok=True)
    
    if not os.path.exists(data_path):
        print("Dataset not found. Generating fresh dataset...")
        from data.generate_data import generate_housing_dataset
        df = generate_housing_dataset(n_samples=7500, random_state=42)
        df.to_csv(data_path, index=False)
    else:
        df = pd.read_csv(data_path)
        
    print(f"Loaded dataset with {len(df)} rows and {len(df.columns)} columns.")
    
    # 1. Preprocessing and Scaling
    pipeline = DataPipeline(artifacts_dir=artifacts_dir)
    X, y_raw = pipeline.fit_transform_dataframe(df)
    pipeline.save_artifacts()
    
    # Target in Lakhs
    y = y_raw / PRICE_UNIT_SCALE
    
    input_dim = X.shape[1]
    print(f"Feature matrix shape: {X.shape}, Input features count: {input_dim}")
    
    # 2. Train / Val / Test Split (70% Train, 15% Validation, 15% Test)
    X_train_full, X_test, y_train_full, y_test = train_test_split(
        X, y, test_size=0.15, random_state=42
    )
    X_train, X_val, y_train, y_val = train_test_split(
        X_train_full, y_train_full, test_size=0.1765, random_state=42
    )  # 0.1765 of 0.85 is ~0.15 of total
    
    print(f"Train samples: {len(X_train)} | Val samples: {len(X_val)} | Test samples: {len(X_test)}")
    
    # 3. Build Model
    model = build_ann_model(input_dim=input_dim, learning_rate=0.0015)
    
    # Callbacks
    callbacks = [
        tf.keras.callbacks.EarlyStopping(
            monitor="val_loss",
            patience=20,
            restore_best_weights=True,
            verbose=1
        ),
        tf.keras.callbacks.ReduceLROnPlateau(
            monitor="val_loss",
            factor=0.5,
            patience=7,
            min_lr=1e-5,
            verbose=1
        )
    ]
    
    # 4. Model Training
    start_time = time.time()
    epochs = 120
    batch_size = 64
    
    print(f"Training ANN for up to {epochs} epochs (Batch Size: {batch_size})...")
    history = model.fit(
        X_train,
        y_train,
        validation_data=(X_val, y_val),
        epochs=epochs,
        batch_size=batch_size,
        callbacks=callbacks,
        verbose=1
    )
    training_duration = time.time() - start_time
    print(f"Training completed in {training_duration:.2f} seconds.")
    
    # 5. Model Evaluation on Test Set
    y_test_pred_lakhs = model.predict(X_test).flatten()
    
    # Convert back to INR
    y_test_inr = y_test * PRICE_UNIT_SCALE
    y_test_pred_inr = y_test_pred_lakhs * PRICE_UNIT_SCALE
    
    r2 = float(r2_score(y_test_inr, y_test_pred_inr))
    mae = float(mean_absolute_error(y_test_inr, y_test_pred_inr))
    mse = float(mean_squared_error(y_test_inr, y_test_pred_inr))
    rmse = float(np.sqrt(mse))
    mape = float(np.mean(np.abs((y_test_inr - y_test_pred_inr) / y_test_inr)) * 100.0)
    
    print("\n" + "=" * 60)
    print("ANN MODEL EVALUATION METRICS ON TEST SET:")
    print("=" * 60)
    print(f"R2 Score:              {r2:.4f} ({r2 * 100:.2f}%)")
    print(f"MAE (Mean Abs Error):  INR {mae:,.2f} ({mae / 100000:.2f} Lakhs)")
    print(f"RMSE:                  INR {rmse:,.2f} ({rmse / 100000:.2f} Lakhs)")
    print(f"MSE:                   {mse:,.2e}")
    print(f"MAPE:                  {mape:.2f}%")
    print("=" * 60)
    
    # 6. Feature Importance via Permutation Analysis
    print("Calculating permutation feature importance...")
    baseline_mae = mean_absolute_error(y_test, y_test_pred_lakhs)
    feature_names = pipeline.feature_columns
    feature_importances = {}
    
    for idx, feat_name in enumerate(feature_names):
        X_test_permuted = X_test.copy()
        np.random.shuffle(X_test_permuted[:, idx])
        perm_pred = model.predict(X_test_permuted, verbose=0).flatten()
        perm_mae = mean_absolute_error(y_test, perm_pred)
        importance = max(0.0, float(perm_mae - baseline_mae))
        feature_importances[feat_name] = importance
        
    # Aggregate importance by high-level attribute
    aggregated_importance = {
        "square_feet": feature_importances.get("square_feet", 0),
        "location": sum(v for k, v in feature_importances.items() if k.startswith("location_")),
        "bedrooms": feature_importances.get("bedrooms", 0),
        "bathrooms": feature_importances.get("bathrooms", 0),
        "property_age": feature_importances.get("property_age", 0),
        "distance_to_city": feature_importances.get("distance_to_city", 0),
        "amenities_score": feature_importances.get("amenities_score", 0),
        "furnishing_status": sum(v for k, v in feature_importances.items() if k.startswith("furnishing_status_")),
        "parking_spaces": feature_importances.get("parking_spaces", 0),
        "floor_level": feature_importances.get("floor_level", 0),
        "facing": sum(v for k, v in feature_importances.items() if k.startswith("facing_")),
        "gated_community": feature_importances.get("gated_community", 0)
    }
    
    # Normalize to 100%
    total_imp = sum(aggregated_importance.values()) or 1.0
    normalized_importance = {
        k: round((v / total_imp) * 100.0, 1) for k, v in aggregated_importance.items()
    }
    # Sort descending
    normalized_importance = dict(sorted(normalized_importance.items(), key=lambda item: item[1], reverse=True))
    
    print("\nNormalized Feature Importance:")
    for feat, imp in normalized_importance.items():
        print(f" - {feat:20s}: {imp}%")
        
    # 7. Save Model and Artifacts
    model_save_path = os.path.join(artifacts_dir, "ann_model.keras")
    model.save(model_save_path)
    print(f"\nModel saved successfully to: {model_save_path}")
    
    # Save training loss history for frontend charts
    history_dict = {
        "epochs": list(range(1, len(history.history["loss"]) + 1)),
        "loss": [float(v) for v in history.history["loss"]],
        "val_loss": [float(v) for v in history.history["val_loss"]],
        "mae": [float(v) for v in history.history["mae"]],
        "val_mae": [float(v) for v in history.history["val_mae"]],
    }
    with open(os.path.join(artifacts_dir, "training_history.json"), "w") as f:
        json.dump(history_dict, f, indent=2)
        
    # Save test sample comparison points for Actual vs Predicted scatter plot
    sample_indices = np.random.choice(len(y_test_inr), size=min(120, len(y_test_inr)), replace=False)
    test_samples = [
        {
            "id": int(i),
            "actual_price": round(float(y_test_inr[idx]), -3),
            "predicted_price": round(float(y_test_pred_inr[idx]), -3),
            "error_percentage": round(float(abs(y_test_inr[idx] - y_test_pred_inr[idx]) / y_test_inr[idx] * 100), 2)
        }
        for i, idx in enumerate(sample_indices)
    ]
    with open(os.path.join(artifacts_dir, "test_samples.json"), "w") as f:
        json.dump(test_samples, f, indent=2)
        
    # Save comprehensive metrics summary
    metrics_summary = {
        "model_name": "Deep Artificial Neural Network (ANN)",
        "framework": "TensorFlow/Keras",
        "r2_score": r2,
        "mae_inr": mae,
        "mae_lakhs": round(mae / PRICE_UNIT_SCALE, 2),
        "rmse_inr": rmse,
        "rmse_lakhs": round(rmse / PRICE_UNIT_SCALE, 2),
        "mse": mse,
        "mape": mape,
        "train_samples": len(X_train),
        "val_samples": len(X_val),
        "test_samples": len(X_test),
        "total_dataset_size": len(df),
        "training_epochs": len(history.history["loss"]),
        "training_duration_seconds": round(training_duration, 2),
        "unit_scale": PRICE_UNIT_SCALE,
        "feature_importance": normalized_importance,
        "architecture_summary": [
            {"layer": "Input Layer", "units": input_dim, "activation": "None", "params": 0},
            {"layer": "Dense Layer 1", "units": 128, "activation": "ReLU + BatchNorm + Dropout(0.2)", "params": input_dim * 128 + 128},
            {"layer": "Dense Layer 2", "units": 64, "activation": "ReLU + BatchNorm + Dropout(0.15)", "params": 128 * 64 + 64},
            {"layer": "Dense Layer 3", "units": 32, "activation": "ReLU", "params": 64 * 32 + 32},
            {"layer": "Dense Layer 4", "units": 16, "activation": "ReLU", "params": 32 * 16 + 16},
            {"layer": "Output Layer", "units": 1, "activation": "Linear", "params": 16 * 1 + 1}
        ]
    }
    with open(os.path.join(artifacts_dir, "metrics.json"), "w") as f:
        json.dump(metrics_summary, f, indent=2)
        
    print(f"Metrics and evaluation artifacts written to: {artifacts_dir}")
    print("=" * 60)
    return metrics_summary


if __name__ == "__main__":
    train_pipeline()
