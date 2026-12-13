# 🚲 CityRide AI

### Smart Urban Mobility Intelligence & Fleet Planning System

CityRide AI is a machine learning-based bike demand prediction and fleet planning system designed to understand and analyze urban bike rental demand.

It uses historical bike-sharing data and a trained **Random Forest Regression model** to predict hourly bike demand. The system combines machine learning with a full-stack web application to provide demand analytics, model explanations, fleet capacity estimates and prediction history through an interactive dashboard.

---

## 🚀 Key Features

- **Bike Demand Prediction:** Predict hourly bike rental demand using weather, time and seasonal information.
- **Demand Analytics:** Visualize bike demand patterns across different hours and seasons.
- **Fleet Planning:** Estimate fleet requirements, shortages and surplus based on predicted demand.
- **Model Insights:** Compare machine learning models and understand feature importance using SHAP.
- **Prediction History:** Store, search and filter previous predictions.
- **Interactive Dashboard:** Access all functionalities through a React-based web interface.

---

## 🧠 Machine Learning

**Dataset:** UCI Bike Sharing Dataset (`hour.csv`)

| Dataset Details | Information |
|---|---|
| Total Records | 17,379 |
| Total Columns | 17 |
| Target Variable | `cnt` |
| Prediction Type | Regression |

### Models Evaluated

1. Baseline Model
2. Linear Regression
3. Decision Tree Regressor
4. Random Forest Regressor

### Model Performance

| Model | MAE | RMSE | R² Score |
|---|---:|---:|---:|
| Random Forest | **55.69** | **83.49** | **0.8566** |
| Decision Tree | 63.59 | 98.68 | 0.7997 |
| Linear Regression | 98.80 | 133.84 | 0.6315 |
| Baseline | 174.98 | 232.61 | -0.1130 |

**Selected Model: Random Forest Regressor**

Random Forest achieved the best performance among the evaluated models.

### Explainable AI – SHAP

SHAP (SHapley Additive exPlanations) is used to understand how individual input features contribute to model predictions.

It helps explain the model's behavior and provides insights into the factors influencing predicted bike demand.

---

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

---

## 🏗️ Project Architecture

```text
CityRide-AI/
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
├── notebooks/
│
├── screenshots/
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Kirti-Kadu/CityRide-AI.git

cd CityRide-AI
```

### 2. Start the Machine Learning API

Open a terminal:

```bash
cd ml-api

python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start FastAPI:

```bash
uvicorn main:app --reload --port 8000
```

API documentation:

http://localhost:8000/docs

### 3. Start the Node.js Backend

Open another terminal from the project root:

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
ML_API_URL=http://127.0.0.1:8000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 4. Start the React Frontend

Open another terminal from the project root:

```bash
cd frontend

npm install

npm run dev
```

Open the application:

http://localhost:5173

**Important:** Configure your own MongoDB connection string. Never upload `.env` files, API keys or database credentials to GitHub.

---

## 📊 Application Modules

| Module | Description |
|---|---|
| Overview | Displays the overall demand summary |
| Demand Prediction | Predicts hourly bike rental demand |
| Demand Analytics | Visualizes demand trends and patterns |
| Fleet Planning | Estimates bike shortages and surplus |
| Model Insights | Displays model evaluation and explanations |
| Prediction History | Maintains previous prediction records |

---

## 📸 Application Screenshots

### 1. Overview Dashboard

![CityRide AI Overview](https://github.com/Kirti-Kadu/CityRide-AI/raw/main/screenshots/01-overview.png)

### 2. Demand Prediction

![Demand Prediction](https://github.com/Kirti-Kadu/CityRide-AI/raw/main/screenshots/02-Prediction.png)

### 3. Demand Analytics

![Demand Analytics](https://github.com/Kirti-Kadu/CityRide-AI/raw/main/screenshots/03-analytics.png)

### 4. Fleet Planning

![Fleet Planning](https://github.com/Kirti-Kadu/CityRide-AI/raw/main/screenshots/04-fleet-planning.png)

### 5. Model Insights

![Model Insights](https://github.com/Kirti-Kadu/CityRide-AI/raw/main/screenshots/05-model-insights.png)

### 6. Prediction History

![Prediction History](https://github.com/Kirti-Kadu/CityRide-AI/raw/main/screenshots/06-history.png)

---

## 🔮 Future Scope

- Integration of real-time bike rental demand data.
- Location-based demand forecasting.
- Advanced fleet redistribution optimization.
- Cloud deployment and scalable API services.
- Integration with live weather information.

---

## 👩‍💻 Project Information

- **Project Name:** CityRide AI
- **Domain:** Machine Learning, Full-Stack Development, Smart Urban Mobility
- **Prediction Model:** Random Forest Regression
- **Application Type:** Full-Stack Web Application

---

### ⭐ CityRide AI

*Making urban mobility smarter through machine learning.*

If you find this project interesting, feel free to explore the repository and its features!
