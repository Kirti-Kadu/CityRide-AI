
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import shap
import pandas as pd
import numpy as np
import os

app = FastAPI(title="CityRide AI - Demand Prediction API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained ML model
MODEL_PATH = "../models/random_forest_bike_demand.pkl"

model = joblib.load(MODEL_PATH)
explainer = shap.TreeExplainer(
    model.named_steps["model"]
)

# Input structure
class BikeDemandInput(BaseModel):
    season: int
    yr: int
    mnth: int
    hr: int
    holiday: int
    weekday: int
    workingday: int
    weathersit: int
    temp: float
    atemp: float
    hum: float
    windspeed: float


@app.get("/")
def home():
    return {
        "message": "CityRide AI API is running successfully!"
    }


@app.post("/predict")
def predict_demand(data: BikeDemandInput):

    input_data = pd.DataFrame([data.model_dump()])

    prediction = model.predict(input_data)[0]

    prediction = max(0, round(float(prediction)))

    return {
        "predicted_demand": prediction,
        "unit": "bikes"
    }
    
    
    
    
@app.get("/feature-importance")
def get_feature_importance():
    try:
        feature_names = (
            model.named_steps["preprocessor"]
            .get_feature_names_out()
        )

        importances = (
            model.named_steps["model"]
            .feature_importances_
        )

        results = [
            {
                "feature": name.replace(
                    "numerical__", ""
                ).replace("categorical__", ""),
                "importance": round(float(score), 4)
            }
            for name, score in zip(
                feature_names, importances
            )
        ]

        results.sort(
            key=lambda x: x["importance"],
            reverse=True
        )

        return {
            "success": True,
            "feature_importance": results[:15]
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

@app.get("/model-evaluation")
def model_evaluation():
    results = [
        {
            "model": "Baseline",
            "mae": 174.98,
            "rmse": 232.61,
            "r2": -0.1130
        },
        {
            "model": "Linear Regression",
            "mae": 98.80,
            "rmse": 133.84,
            "r2": 0.6315
        },
        {
            "model": "Decision Tree",
            "mae": 63.59,
            "rmse": 98.68,
            "r2": 0.7997
        },
        {
            "model": "Random Forest",
            "mae": 55.69,
            "rmse": 83.49,
            "r2": 0.8566
        }
    ]

    return {
        "success": True,
        "best_model": "Random Forest",
        "results": results
    }

@app.get("/model-evaluation")
def model_evaluation():

    results = [
        {
            "model": "Dummy Regressor",
            "mae": 0, 
            "rmse": 0,
            "r2": 0
        },
        {
            "model": "Linear Regression",
            "mae": 0,
            "rmse": 0,
            "r2": 0
        },
        {
            "model": "Decision Tree",
            "mae": 0,
            "rmse": 0,
            "r2": 0
        },
        {
            "model": "Random Forest",
            "mae": 55.69,
            "rmse": 83.49,
            "r2": 0.8566
        }
    ]

    return {
        "success": True,
        "results": results
    }
        
        

@app.post("/explain")
def explain_prediction(input_data: BikeDemandInput):

    # Convert input into DataFrame
    input_df = pd.DataFrame([input_data.dict()])

    # Transform input using trained preprocessor
    transformed_data = model.named_steps["preprocessor"].transform(input_df)

    # Convert sparse matrix to dense array
    if hasattr(transformed_data, "toarray"):
        transformed_data = transformed_data.toarray()

    transformed_data = np.asarray(transformed_data, dtype=np.float32)

    # Calculate SHAP values
    shap_values = explainer.shap_values(transformed_data)

    # Get feature names
    feature_names = model.named_steps["preprocessor"].get_feature_names_out()

    # Extract first prediction's SHAP values
    values = np.asarray(shap_values).reshape(-1)

    # Sort features by absolute SHAP impact
    explanation = sorted(
        [
            {
                "feature": name,
                "shap_value": round(float(value), 4)
            }
            for name, value in zip(feature_names, values)
        ],
        key=lambda x: abs(x["shap_value"]),
        reverse=True
    )

    return {
        "explanation": explanation[:10]
    }        

