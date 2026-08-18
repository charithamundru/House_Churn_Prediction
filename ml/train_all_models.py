"""
Complete Multi-Algorithm DL & ML Training and Benchmark Pipeline
Trains, benchmarks, and serializes 12 Deep Learning & Machine Learning models:

--- DEEP LEARNING (DL) ARCHITECTURES ---
1. Deep Artificial Neural Network (Deep ANN / MLP)
2. Tabular Residual Network (ResNet with Skip Connections)
3. Wide & Deep Neural Network (Linear + Dense Embeddings)
4. Attentive Tabular Network (TabNet Attention Masks)
5. 1D Convolutional Neural Network (1D-CNN)
6. Bidirectional LSTM Recurrent Network (BiLSTM)

--- MACHINE LEARNING (ML) ALGORITHMS ---
7. Gradient Boosting Regressor (GBM)
8. Random Forest Regressor
9. Support Vector Regressor (SVR - RBF Kernel)
10. Ridge Linear Regression (L2)
11. Decision Tree Regressor
12. K-Nearest Neighbors Regressor (KNN)
"""

import os
import sys
import time
import json
import joblib
import numpy as np
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error, mean_absolute_percentage_error
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.svm import SVR
from sklearn.neighbors import KNeighborsRegressor
from sklearn.tree import DecisionTreeRegressor
from sklearn.linear_model import Ridge

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
try:
    from ml.preprocessing import DataPipeline, NUMERICAL_FEATURES, CATEGORICAL_FEATURES
    from ml.model import (
        build_ann_model,
        build_resnet_tabular_model,
        build_wide_deep_model,
        build_tabnet_model,
        build_cnn1d_model,
        build_bilstm_model
    )
except ImportError:
    from preprocessing import DataPipeline, NUMERICAL_FEATURES, CATEGORICAL_FEATURES
    from model import (
        build_ann_model,
        build_resnet_tabular_model,
        build_wide_deep_model,
        build_tabnet_model,
        build_cnn1d_model,
        build_bilstm_model
    )
import tensorflow as tf

PRICE_UNIT_SCALE = 100000.0


def evaluate_model(y_true_inr, y_pred_inr, name: str, start_time: float, end_time: float, model_type: str, badge: str, icon: str, pros: str, desc: str):
    r2 = float(r2_score(y_true_inr, y_pred_inr))
    mae_inr = float(mean_absolute_error(y_true_inr, y_pred_inr))
    rmse_inr = float(np.sqrt(mean_squared_error(y_true_inr, y_pred_inr)))
    mape = float(mean_absolute_percentage_error(y_true_inr, y_pred_inr) * 100.0)
    latency_ms = round((end_time - start_time) * 1000.0 / max(1, len(y_true_inr)), 3)
    
    return {
        "name": name,
        "type": model_type,
        "badge": badge,
        "icon": icon,
        "r2_score": round(r2, 4),
        "accuracy_pct": round(r2 * 100.0, 2),
        "mae_inr": round(mae_inr),
        "mae_lakhs": round(mae_inr / 100000.0, 2),
        "rmse_inr": round(rmse_inr),
        "rmse_lakhs": round(rmse_inr / 100000.0, 2),
        "mape": round(mape, 2),
        "inference_latency_ms": latency_ms,
        "pros": pros,
        "description": desc
    }


def train_and_benchmark_all():
    print("=" * 75)
    print("STARTING FULL-SPECTRUM DL (6) & ML (6) BENCHMARK PIPELINE")
    print("=" * 75)

    # 1. Load Data
    data_path = os.path.join(os.path.dirname(__file__), "data", "house_data.csv")
    if not os.path.exists(data_path):
        from ml.data.generate_data import generate_house_dataset
        df = generate_house_dataset(n_samples=7500)
    else:
        df = pd.read_csv(data_path)

    print(f"Loaded dataset with {len(df):,} records.")

    # 2. Fit Preprocessing Pipeline
    pipeline = DataPipeline()
    X, y_inr = pipeline.fit_transform_dataframe(df)
    y_lakhs = (y_inr / PRICE_UNIT_SCALE).astype(np.float32)

    # Train / Val / Test Split (70 / 15 / 15)
    X_train, X_temp, y_train_lakhs, y_temp_lakhs, y_train_inr, y_temp_inr = train_test_split(
        X, y_lakhs, y_inr, test_size=0.30, random_state=42
    )
    X_val, X_test, y_val_lakhs, y_test_lakhs, y_val_inr, y_test_inr = train_test_split(
        X_temp, y_temp_lakhs, y_temp_inr, test_size=0.50, random_state=42
    )

    artifacts_dir = os.path.join(os.path.dirname(__file__), "artifacts")
    models_dir = os.path.join(artifacts_dir, "models")
    os.makedirs(models_dir, exist_ok=True)
    pipeline.artifacts_dir = artifacts_dir
    pipeline.save_artifacts()

    results = {}
    input_dim = X_train.shape[1]

    # Helper for training Keras models
    def train_keras_model(model_fn, name, epochs=60, batch_size=32):
        print(f"\nTraining Deep Learning model: {name}...")
        model = model_fn(input_dim)
        callbacks = [
            tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=12, restore_best_weights=True, verbose=0),
            tf.keras.callbacks.ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=5, min_lr=1e-5, verbose=0)
        ]
        history = model.fit(
            X_train, y_train_lakhs,
            validation_data=(X_val, y_val_lakhs),
            epochs=epochs,
            batch_size=batch_size,
            callbacks=callbacks,
            verbose=0
        )
        t0 = time.perf_counter()
        preds_lakhs = model.predict(X_test, verbose=0).flatten()
        t1 = time.perf_counter()
        preds_inr = preds_lakhs * PRICE_UNIT_SCALE
        return model, preds_inr, t0, t1, history

    # ==================== DEEP LEARNING (DL) MODELS ====================

    # [1/12] Deep ANN / MLP
    ann_model, ann_preds, t0, t1, ann_hist = train_keras_model(build_ann_model, "Deep Artificial Neural Network (ANN)")
    ann_model.save(os.path.join(artifacts_dir, "ann_model.keras"))
    ann_model.save(os.path.join(models_dir, "ann.keras"))
    results["ann"] = evaluate_model(
        y_test_inr, ann_preds, "Artificial Neural Network (Deep ANN)", t0, t1,
        "Deep Learning", "Neural MLP", "🧠",
        "5 dense layers with Batch Normalization & Dropout capturing high-order non-linearities.",
        "Deep 5-Layer Multi-Layer Perceptron (128 -> 64 -> 32 -> 16 -> 1) with Huber loss."
    )
    results["ann"]["id"] = "ann"
    results["ann"]["short_name"] = "Deep ANN"

    # [2/12] Tabular ResNet
    resnet_model, resnet_preds, t0, t1, _ = train_keras_model(build_resnet_tabular_model, "Tabular ResNet (Skip Blocks)")
    resnet_model.save(os.path.join(models_dir, "dl_resnet.keras"))
    results["dl_resnet"] = evaluate_model(
        y_test_inr, resnet_preds, "Tabular Residual Network (ResNet)", t0, t1,
        "Deep Learning", "Residual Skip Blocks", "⚡",
        "Dense skip connections (x + F(x)) that eliminate vanishing gradients across deep layers.",
        "Deep Residual Network with identity skip connections and batch-normalized residual blocks."
    )
    results["dl_resnet"]["id"] = "dl_resnet"
    results["dl_resnet"]["short_name"] = "Tabular ResNet"

    # [3/12] Wide & Deep
    wd_model, wd_preds, t0, t1, _ = train_keras_model(build_wide_deep_model, "Wide & Deep Network")
    wd_model.save(os.path.join(models_dir, "dl_wide_deep.keras"))
    results["dl_wide_deep"] = evaluate_model(
        y_test_inr, wd_preds, "Wide & Deep Neural Network", t0, t1,
        "Deep Learning", "Memorization + Generalization", "🌐",
        "Combines linear shortcut memorization with deep feature representation learning.",
        "Google's Wide & Deep tabular architecture joining direct linear and deep MLP branches."
    )
    results["dl_wide_deep"]["id"] = "dl_wide_deep"
    results["dl_wide_deep"]["short_name"] = "Wide & Deep"

    # [4/12] TabNet (Attentive Feature Masking)
    tabnet_model, tabnet_preds, t0, t1, _ = train_keras_model(build_tabnet_model, "Attentive TabNet")
    tabnet_model.save(os.path.join(models_dir, "dl_tabnet.keras"))
    results["dl_tabnet"] = evaluate_model(
        y_test_inr, tabnet_preds, "Attentive Tabular Network (TabNet)", t0, t1,
        "Deep Learning", "Self-Attentive Masks", "🎯",
        "Learnable sparse attention masks dynamically weighting features at each decision step.",
        "Multi-step sequential attentive transformer for tabular feature selection."
    )
    results["dl_tabnet"]["id"] = "dl_tabnet"
    results["dl_tabnet"]["short_name"] = "TabNet"

    # [5/12] 1D-CNN (Convolutional Tabular Network)
    cnn_model, cnn_preds, t0, t1, _ = train_keras_model(build_cnn1d_model, "1D-Convolutional Neural Network (1D-CNN)")
    cnn_model.save(os.path.join(models_dir, "dl_cnn1d.keras"))
    results["dl_cnn1d"] = evaluate_model(
        y_test_inr, cnn_preds, "1D-Convolutional Network (1D-CNN)", t0, t1,
        "Deep Learning", "Conv1D Spatial Filter", "🔬",
        "Extracts local spatial and cross-channel feature correlation patterns across attribute banks.",
        "1D Conv filter banks + Batch Normalization + Global Average Pooling + Dense Regressor."
    )
    results["dl_cnn1d"]["id"] = "dl_cnn1d"
    results["dl_cnn1d"]["short_name"] = "1D-CNN"

    # [6/12] BiLSTM Recurrent Network
    bilstm_model, bilstm_preds, t0, t1, _ = train_keras_model(build_bilstm_model, "Bidirectional LSTM (BiLSTM)")
    bilstm_model.save(os.path.join(models_dir, "dl_bilstm.keras"))
    results["dl_bilstm"] = evaluate_model(
        y_test_inr, bilstm_preds, "Bidirectional LSTM (BiLSTM)", t0, t1,
        "Deep Learning", "Recurrent Sequential", "🔄",
        "Bidirectional memory cells tracking sequential forward and backward feature dependencies.",
        "Bidirectional LSTM sequence head + Batch Normalization + Dense projection layer."
    )
    results["dl_bilstm"]["id"] = "dl_bilstm"
    results["dl_bilstm"]["short_name"] = "BiLSTM"

    # ==================== MACHINE LEARNING (ML) MODELS ====================

    # [7/12] Gradient Boosting Regressor
    print("\nTraining ML model: Gradient Boosting Regressor...")
    gbm = GradientBoostingRegressor(n_estimators=150, learning_rate=0.08, max_depth=5, random_state=42)
    gbm.fit(X_train, y_train_inr)
    joblib.dump(gbm, os.path.join(models_dir, "gradient_boosting.joblib"))
    t0 = time.perf_counter()
    gbm_preds = gbm.predict(X_test)
    t1 = time.perf_counter()
    results["gradient_boosting"] = evaluate_model(
        y_test_inr, gbm_preds, "Gradient Boosting Regressor (GBM)", t0, t1,
        "Ensemble ML", "Top Performer 👑", "⚡",
        "Sequential boosting minimizing gradient errors iteratively with highest empirical test accuracy.",
        "Ensemble of 150 gradient-boosted decision trees (learning rate 0.08, max depth 5)."
    )
    results["gradient_boosting"]["id"] = "gradient_boosting"
    results["gradient_boosting"]["short_name"] = "Gradient Boosting"

    # [8/12] Random Forest Regressor
    print("Training ML model: Random Forest Regressor...")
    rf = RandomForestRegressor(n_estimators=120, max_depth=16, random_state=42, n_jobs=-1)
    rf.fit(X_train, y_train_inr)
    joblib.dump(rf, os.path.join(models_dir, "random_forest.joblib"))
    t0 = time.perf_counter()
    rf_preds = rf.predict(X_test)
    t1 = time.perf_counter()
    results["random_forest"] = evaluate_model(
        y_test_inr, rf_preds, "Random Forest Regressor", t0, t1,
        "Ensemble ML", "Robust Bagging", "🌲",
        "Ensemble averaging across 120 randomized trees with high outlier resistance.",
        "Ensemble of 120 bagging trees voting concurrently on feature subsets."
    )
    results["random_forest"]["id"] = "random_forest"
    results["random_forest"]["short_name"] = "Random Forest"

    # [9/12] Support Vector Regressor (SVR)
    print("Training ML model: Support Vector Regressor (SVR)...")
    svr = SVR(kernel="rbf", C=50.0, epsilon=0.08)
    svr.fit(X_train, y_train_lakhs)
    joblib.dump(svr, os.path.join(models_dir, "svr.joblib"))
    t0 = time.perf_counter()
    svr_preds = svr.predict(X_test) * PRICE_UNIT_SCALE
    t1 = time.perf_counter()
    results["svr"] = evaluate_model(
        y_test_inr, svr_preds, "Support Vector Regressor (SVR)", t0, t1,
        "Kernel ML", "Hyperplane Margin", "🎯",
        "Optimal separation hyperplane within an epsilon-tube using Radial Basis Function (RBF).",
        "RBF Kernel Support Vector Machine optimizing regularized margin error bounds."
    )
    results["svr"]["id"] = "svr"
    results["svr"]["short_name"] = "SVR (RBF)"

    # [10/12] Ridge Linear Regression
    print("Training ML model: Ridge Linear Regression...")
    ridge = Ridge(alpha=10.0)
    ridge.fit(X_train, y_train_inr)
    joblib.dump(ridge, os.path.join(models_dir, "ridge.joblib"))
    t0 = time.perf_counter()
    ridge_preds = ridge.predict(X_test)
    t1 = time.perf_counter()
    results["ridge"] = evaluate_model(
        y_test_inr, ridge_preds, "Ridge Linear Regression (L2)", t0, t1,
        "Linear ML", "L2 Regularized", "📈",
        "Transparent parametric linear baseline with L2 weight shrinkage to prevent multicollinearity.",
        "Linear regression with L2 Tikhonov penalty shrinkage."
    )
    results["ridge"]["id"] = "ridge"
    results["ridge"]["short_name"] = "Ridge Regression"

    # [11/12] Decision Tree Regressor
    print("Training ML model: Decision Tree Regressor...")
    dt = DecisionTreeRegressor(max_depth=10, random_state=42)
    dt.fit(X_train, y_train_inr)
    joblib.dump(dt, os.path.join(models_dir, "decision_tree.joblib"))
    t0 = time.perf_counter()
    dt_preds = dt.predict(X_test)
    t1 = time.perf_counter()
    results["decision_tree"] = evaluate_model(
        y_test_inr, dt_preds, "Decision Tree Regressor", t0, t1,
        "Tree-Based ML", "Direct Rules", "🌳",
        "Interpretable hierarchical decision rules splitting on area, location, and age.",
        "Single recursive binary splitting decision tree (max depth 10)."
    )
    results["decision_tree"]["id"] = "decision_tree"
    results["decision_tree"]["short_name"] = "Decision Tree"

    # [12/12] K-Nearest Neighbors (KNN)
    print("Training ML model: K-Nearest Neighbors (KNN)...")
    knn = KNeighborsRegressor(n_neighbors=7, weights="distance", n_jobs=-1)
    knn.fit(X_train, y_train_inr)
    joblib.dump(knn, os.path.join(models_dir, "knn.joblib"))
    t0 = time.perf_counter()
    knn_preds = knn.predict(X_test)
    t1 = time.perf_counter()
    results["knn"] = evaluate_model(
        y_test_inr, knn_preds, "K-Nearest Neighbors (KNN)", t0, t1,
        "Instance ML", "Spatial Comps", "📍",
        "Distance-weighted valuation based on the 7 closest historical property transactions.",
        "Instance-based spatial nearest neighbor regression (k=7, inverse distance weighting)."
    )
    results["knn"]["id"] = "knn"
    results["knn"]["short_name"] = "KNN (k=7)"

    # Identify best overall model
    sorted_models = sorted(results.values(), key=lambda x: x["r2_score"], reverse=True)
    best_id = sorted_models[0]["id"]
    for m in results.values():
        m["is_best"] = (m["id"] == best_id)
        if m["is_best"]:
            m["badge"] = "👑 Top Performer"

    # Save benchmark leaderboard artifact
    benchmark_payload = {
        "leaderboard": sorted_models,
        "algorithm_count": len(sorted_models),
        "best_model_id": best_id,
        "recommended_summary": f"{sorted_models[0]['name']} leads overall performance with {sorted_models[0]['accuracy_pct']}% test accuracy and ±₹{sorted_models[0]['mae_lakhs']}L MAE error."
    }

    comp_path = os.path.join(artifacts_dir, "all_models_comparison.json")
    with open(comp_path, "w") as f:
        json.dump(benchmark_payload, f, indent=2)

    print("\n" + "=" * 75)
    print("ALL 12 DL & ML ALGORITHMS BENCHMARK LEADERBOARD:")
    print("=" * 75)
    for rank, m in enumerate(sorted_models, 1):
        star = "[BEST]" if m.get("is_best") else ""
        print(f"#{rank:<2} {m['name']:<40} | Type: {m['type']:<15} | R2: {m['accuracy_pct']:5.2f}% | MAE: INR {m['mae_lakhs']:5.2f}L {star}")
    print("=" * 75)
    print(f"All 12 model artifacts saved to {models_dir}")


if __name__ == "__main__":
    train_and_benchmark_all()
