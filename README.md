# 🧪 Virtual Materials Lab

A modular, full-stack Scientific Machine Learning platform for predicting material properties. Built with FastAPI, React, and XGBoost.

> **MVP Status:** Concrete Compressive Strength Lab is live. Alloys and Specialty Glass labs coming in Phase 2.

![Python](https://img.shields.io/badge/Python-3.10+-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green)
![React](https://img.shields.io/badge/React-18-61DAFB)
![XGBoost](https://img.shields.io/badge/XGBoost-R²%3D0.9376-brightgreen)

---

## 🏗️ Architecture

```
materials-virtual-lab/
├── Cement/                        ← FastAPI Backend (Concrete Lab)
│   ├── app/
│   │   ├── main.py                ← App entry, CORS, lifespan loader
│   │   ├── schemas.py             ← Pydantic input/output models
│   │   └── routers/
│   │       └── predict.py         ← POST /predict endpoint
│   ├── models/
│   │   └── concrete_model_metadata.json
│   └── run.py
├── concrete-lab/                  ← React + Vite Frontend
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       └── components/
│           ├── InputPanel.jsx
│           └── ResultPanel.jsx
├── requirements.txt
├── Makefile
├── .env.example
└── .gitignore
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 20+
- Trained model file: `Cement/models/concrete_model.joblib`

> **Note:** The `.joblib` model file is not included in this repo.
> Retrain it using the Google Colab notebook — see **Model Training** below.

### 1. Clone the repo
```bash
git clone https://github.com/parthshrivastava/materials-virtual-lab.git
cd materials-virtual-lab
```

### 2. Backend
```bash
make install-backend
make dev-backend
# FastAPI running at http://localhost:8000
```

### 3. Frontend
```bash
make install-frontend
make dev-frontend
# React app running at http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `GET` | `/metadata` | Model info, version, CV scores |
| `POST` | `/predict` | Predict compressive strength |

### POST /predict — Request
```json
{
  "cement": 350.0,
  "blast_furnace_slag": 0.0,
  "fly_ash": 0.0,
  "water": 175.0,
  "superplasticizer": 6.0,
  "coarse_aggregate": 1050.0,
  "fine_aggregate": 800.0,
  "age": 28
}
```

### POST /predict — Response
```json
{
  "predicted_strength_mpa": 41.69,
  "engineered_features": {
    "water_cement_ratio": 0.5,
    "total_binder": 350.0,
    "binder_ratio": 0.1591,
    "aggregate_ratio": 1.3125
  },
  "model_version": "1.0.0"
}
```

---

## 🤖 Model Performance

| Metric | Value |
|--------|-------|
| Algorithm | XGBoost Regressor |
| Features | 12 (8 raw + 4 engineered) |
| Training rows | 804 |
| Test R² | 0.9376 |
| CV R² (5-fold) | 0.9344 ± 0.0092 |
| RMSE | 4.31 MPa |
| MAE | 2.77 MPa |

---

## 🗺️ Roadmap

- [x] **Phase 1** — Concrete Compressive Strength MVP
- [ ] **Phase 2** — Multi-lab scaffolding (Alloys via Materials Project API)
- [ ] **Phase 3** — Inverse design (`/optimize` endpoint)
- [ ] **Phase 4** — Cloud deployment (Render + Vercel)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| ML Training | Python, XGBoost, scikit-learn, Google Colab |
| Backend | FastAPI, Uvicorn, Pydantic |
| Frontend | React 18, Vite, Recharts |
| Cost | **$0** |

---

## 📄 License

MIT License
