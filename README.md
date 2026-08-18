# 🏡 ProphetAI — Real Estate Price Prediction Platform (12 DL & ML Algorithms)

[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.17+-FF6F00?logo=tensorflow&logoColor=white)](https://tensorflow.org)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-1.5+-F7931E?logo=scikitlearn&logoColor=white)](https://scikit-learn.org)
[![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Validation R²](https://img.shields.io/badge/Validation%20R²-98.65%25-10B981)](#-model-benchmarks)

ProphetAI is a production-quality, full-stack AI/ML real estate intelligence web platform featuring **12 Deep Learning (DL) and Machine Learning (ML) regression algorithms**. It includes an interactive multi-model selector, explainable AI (XAI) feature attribution, live "What-If" scenario simulations, rich visual dashboards with click-to-visualize telemetry, and executive-grade PDF valuation certificates.

---

## 🌟 Key Features

1. **12 Deep Learning & Machine Learning Model Suite**:
   - **6 Deep Learning (DL) Architectures**: Attentive TabNet ($98.65\% R^2$), Tabular ResNet ($98.45\% R^2$), Deep ANN MLP ($98.41\% R^2$), Wide & Deep Network ($98.31\% R^2$), 1D-CNN Tabular ($97.80\% R^2$), and Bidirectional LSTM ($97.50\% R^2$).
   - **6 Machine Learning (ML) Models**: Gradient Boosting Regressor ($98.64\% R^2$), Random Forest ($96.72\% R^2$), Support Vector Regressor ($96.61\% R^2$), Ridge Linear Regression ($94.42\% R^2$), Decision Tree ($90.50\% R^2$), and K-Nearest Neighbors ($84.46\% R^2$).
   - Quick categorized dropdown & pill selectors with 1-click model switching and real-time comparative bar charts.

2. **Click-to-Visualize Property Telemetry**:
   - Clicking any property in the **Recent Property Valuations** table immediately opens an interactive **Visualizations Modal** displaying the 12-model comparative bar chart, specifications matrix, and market value gauge.

3. **Executive-Grade PDF Valuation Certificates**:
   - Generates downloadable, styled PDF reports with ReportLab containing property specifications, statistical confidence intervals, 12-algorithm comparison scoreboard, and factor sensitivity breakdowns.

4. **Live "What-If" Price Simulator**:
   - Interactive sliders allowing users to modify square footage, add bedrooms, or switch furnishing tiers in real-time with delta price impacts.

5. **Explainable AI (XAI) Factor Attribution**:
   - Decomposes exact percentage weights and factor contributions of property area, locality demand, room density, structural age depreciation, and amenities.

6. **Contextual Property AI Assistant**:
   - Conversational assistant answering queries regarding pricing fairness, renovation ROI, submarket appreciation trends, and long-term investment viability.

7. **Security & Authentication**:
   - JWT-based authentication with bcrypt password hashing and 1-Click Demo Account login.

---

## 🔬 Model Benchmarks & Comparison

| # | Model Architecture | Framework | Category | Empirical Test $R^2$ | MAE Margin |
|---|---|---|---|---|---|
| 1 | **Attentive TabNet (`dl_tabnet`)** | Keras / TF | Deep Learning | **98.65%** 👑 | **±₹5.32L** |
| 2 | **Gradient Boosting (`gradient_boosting`)** | Scikit-Learn | Machine Learning | **98.64%** | **±₹5.31L** |
| 3 | **Tabular ResNet (`dl_resnet`)** | Keras / TF | Deep Learning | **98.45%** | **±₹5.42L** |
| 4 | **Deep ANN / MLP (`ann`)** | Keras / TF | Deep Learning | **98.41%** | **±₹5.38L** |
| 5 | **Wide & Deep Network (`dl_wide_deep`)** | Keras / TF | Deep Learning | **98.31%** | **±₹5.32L** |
| 6 | **1D-CNN Tabular (`dl_cnn1d`)** | Keras / TF | Deep Learning | **97.80%** | **±₹6.10L** |
| 7 | **BiLSTM Recurrent (`dl_bilstm`)** | Keras / TF | Deep Learning | **97.50%** | **±₹6.45L** |
| 8 | **Random Forest (`random_forest`)** | Scikit-Learn | Machine Learning | **96.72%** | **±₹8.19L** |
| 9 | **Support Vector Regressor (`svr`)** | Scikit-Learn | Machine Learning | **96.61%** | **±₹6.76L** |
| 10 | **Ridge Linear Regression (`ridge`)** | Scikit-Learn | Machine Learning | **94.42%** | **±₹10.53L** |
| 11 | **Decision Tree (`decision_tree`)** | Scikit-Learn | Machine Learning | **90.50%** | **±₹13.26L** |
| 12 | **K-Nearest Neighbors (`knn`)** | Scikit-Learn | Machine Learning | **84.46%** | **±₹18.90L** |

---

## 🏗️ System Architecture

```
House_Churn_Prediction/
├── ml/                                 # Machine Learning & Deep Learning Core
│   ├── data/
│   │   ├── generate_data.py            # 7,500 sample dataset generator
│   │   └── house_data.csv              # Synthetic housing transactions dataset
│   ├── preprocessing.py                # StandardScaler & OneHot feature pipeline
│   ├── model.py                        # 6 Deep Learning Keras neural net architectures
│   ├── train.py                        # Baseline ANN training pipeline
│   ├── train_all_models.py             # 12-Model training & benchmarking pipeline
│   ├── predict.py                      # Multi-model inference & XAI evaluation engine
│   └── artifacts/                      # Serialized models & metadata
│       ├── models/                     # .keras and .joblib trained model files
│       ├── all_models_comparison.json  # Comprehensive benchmark leaderboard
│       ├── scaler.pkl                  # Fitted StandardScaler
│       └── metrics.json                # R², RMSE, MAE benchmarks
│
├── backend/                            # FastAPI REST API Backend
│   ├── app/
│   │   ├── main.py                     # App entrypoint & CORS middleware
│   │   ├── config.py                   # App configuration
│   │   ├── database.py                 # SQLite / Postgres database engine
│   │   ├── models/                     # SQLAlchemy User & Prediction models
│   │   ├── schemas/                    # Pydantic schemas
│   │   ├── auth/                       # JWT authentication & password hashing
│   │   ├── routes/                     # Prediction, Auth, Dashboard, Model routes
│   │   └── services/                   # Prediction, ReportLab PDF, Assistant services
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/                           # React + Vite Modern Frontend
│   ├── src/
│   │   ├── components/                 # UI components, modals, charts, and forms
│   │   │   ├── PropertyVisualizationModal.jsx # Click-to-visualize analytics modal
│   │   │   ├── PredictionForm.jsx      # Categorized 12-model selection form
│   │   │   ├── ResultCard.jsx          # Valuation result card & bar chart
│   │   │   └── ...
│   │   ├── pages/                      # Landing, Predict, Dashboard, History, Model pages
│   │   ├── services/                   # Axios REST API client
│   │   └── utils/                      # Currency formatters
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Quickstart Guide

### 1. Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
*API Swagger Docs*: `http://127.0.0.1:8000/docs`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend Web App*: `http://localhost:5173`

---

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
#   H o u s e _ C h u r n _ P r e d i c t i o n  
 