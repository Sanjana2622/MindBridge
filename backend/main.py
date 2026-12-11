

import joblib
import pandas as pd
import numpy as np
import shap

from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

BASE_DIR = Path(__file__).resolve().parent

# Load trained model and original feature names
model = joblib.load(BASE_DIR / "mindbridge_best_model.pkl")
feature_names = joblib.load(BASE_DIR / "mindbridge_feature_names.pkl")

# Load SHAP background and encoded feature names
background = joblib.load(BASE_DIR / "mindbridge_shap_background.pkl")
shap_feature_names = joblib.load(
    BASE_DIR / "mindbridge_shap_feature_names.pkl"
)

# Get preprocessing and trained Logistic Regression model
preprocessor = model.named_steps["preprocessor"]
estimator = model.named_steps["model"]

# Create SHAP explainer
explainer = shap.Explainer(
    estimator,
    background,
    feature_names=shap_feature_names
)

app = FastAPI(title="MindBridge API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "MindBridge API is running!"}


@app.post("/predict")
def predict(data: dict):
    try:
        # Check that all required features are provided
        missing = [
            name for name in feature_names
            if name not in data
        ]

        if missing:
            raise HTTPException(
                status_code=400,
                detail=f"Missing features: {missing}"
            )

        # Prepare original input
        input_data = pd.DataFrame(
            [[data[name] for name in feature_names]],
            columns=feature_names
        )

        # Get prediction
        prediction = int(model.predict(input_data)[0])

        probabilities = model.predict_proba(input_data)[0]
        depression_probability = float(probabilities[1])

        # Transform input using the saved preprocessing pipeline
        transformed_input = preprocessor.transform(input_data)

        if hasattr(transformed_input, "toarray"):
            transformed_input = transformed_input.toarray()

        # Calculate individual SHAP explanation
        shap_result = explainer(transformed_input)

        shap_values = np.asarray(shap_result.values)

        # Handle different SHAP output shapes
        if shap_values.ndim == 3:
            shap_values = shap_values[0, :, 1]
        elif shap_values.ndim == 2:
            shap_values = shap_values[0]

        # Get the most influential features
        explanations = []

        for name, impact in zip(
            shap_feature_names,
            shap_values
        ):
            clean_name = (
                name.replace("num__", "")
                    .replace("cat__", "")
            )

            explanations.append({
                "feature": clean_name,
                "impact": round(float(impact), 5),
                "direction": (
                    "increases"
                    if impact > 0
                    else "decreases"
                    if impact < 0
                    else "neutral"
                )
            })

        explanations.sort(
            key=lambda item: abs(item["impact"]),
            reverse=True
        )

        return {
            "prediction": prediction,
            "probability": round(
                depression_probability * 100, 2
            ),
            "message": (
                "Model indicates the dataset's depression label is 1"
                if prediction == 1
                else "Model indicates the dataset's depression label is 0"
            ),
            "explanations": explanations[:8]
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

