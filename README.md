# 🚲 CityRide AI
### Smart Urban Mobility Intelligence & Fleet Planning System

CityRide AI is a machine learning-based bike demand prediction and fleet planning system designed to help understand urban bike rental demand.

It uses historical bike-sharing data and a trained Random Forest regression model to predict hourly bike demand. The system provides demand analytics, model explanations, fleet capacity estimates, and prediction history through an interactive full-stack web application.

---

## 🚀 Key Features

- **Bike Demand Prediction:** Predict hourly bike rental demand using weather, time, and seasonal information.
- **Demand Analytics:** Visualize demand patterns across hours and seasons.
- **Fleet Planning:** Estimate fleet capacity, shortages, and surplus based on predicted demand.
- **Model Insights:** Compare ML models and understand feature importance using SHAP.
- **Prediction History:** Store, search, and filter previous predictions.
- **Interactive Dashboard:** Access all functionalities through a React-based interface.

## 🧠 Machine Learning

**Dataset:** UCI Bike Sharing Dataset (`hour.csv`)

- 17,379 records
- 17 columns
- Target variable: `cnt` (total bike rentals)

### Models Evaluated

1. Baseline Model
2. Linear Regression
3. Decision Tree Regressor
4. Random Forest Regressor

### Model Performance

| Model | MAE | RMSE | R² Score |
|---|---:|---:|---:|
| Random Forest | 55.69 | 83.49 | 0.8566 |
| Decision Tree | 63.59 | 98.68 | 0.7997 |
| Linear Regression | 98.80 | 133.84 | 0.6315 |
| Baseline | 174.98 | 232.61 | -0.1130 |

**Selected Model:** Random Forest Regressor

SHAP is used to explain how input features contribute to individual predictions. Feature importance indicates model behavior, not causation.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, Vite, Chakra UI, Recharts |
| Backend | Node.js, Express.js |
| ML API | Python, FastAPI |
| Machine Learning | Pandas, NumPy, Scikit-learn |
| Explainable AI | SHAP |
| Database | MongoDB Atlas |
| Model Storage | Joblib |

## 🏗️ Project Architecture

```text
CityRide/
│
├── backend/
│   ├── config/
│   ├── models/
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── layouts/
│       └── pages/
│
├── ml-api/
│   ├── main.py
│   └── requirements.txt
│
├── dataset/
│   ├── hour.csv
│   └── day.csv
│
├── models/
│   └── random_forest_bike_demand.pkl
│
└── notebooks/
    ├── 01_dataset_understanding copy.ipynb
    ├── 02_Data_Preprocessing.ipynb
    └── 03_Model_Training.ipynb
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CityRide
```

### 2. Start the ML API

```bash
cd ml-api
python -m venv venv
```

Activate the environment on Windows:

```powershell
.\venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start FastAPI:

```bash
uvicorn main:app --reload --port 8000
```

API documentation: `http://localhost:8000/docs`

### 3. Start the Node.js backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file using your own configuration:

```env
PORT=5000
ML_API_URL=http://127.0.0.1:8000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 4. Start the React frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open: `http://localhost:5173`

**Note:** Configure your own MongoDB connection string. Never upload `.env` files or credentials to GitHub.

## 📊 Application Modules

1. Overview
2. Demand Prediction
3. Demand Analytics
4. Fleet Planning
5. Model Insights
6. Prediction History


## 📸 Application Screenshots

### 1. Overview Dashboard
![Overview](screenshots/01-overview.png)

### 2. Demand Prediction
![Demand Prediction](screenshots/02-Prediction.png)

### 3. Demand Analytics
![Demand Analytics](screenshots/03-analytics.png)

### 4. Fleet Planning
![Fleet Planning](screenshots/04-fleet-planning.png)

### 5. Model Insights
![Model Insights](screenshots/05-model-insights.png)

### 6. Prediction History
![Prediction History](screenshots/06-history.png)


## 🔮 Future Scope

- Real-time bike rental demand integration.
- Location-based demand forecasting.
- Advanced fleet redistribution optimization.
- Cloud deployment and scalable API services.
- Integration with live weather information.

## 👩‍💻 Project Information

**Project Name:** CityRide AI  
**Domain:** Machine Learning, Full-Stack Development, Smart Urban Mobility  
**Model:** Random Forest Regression

---

*CityRide AI – Making urban mobility smarter through machine learning.*
