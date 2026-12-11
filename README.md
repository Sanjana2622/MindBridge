# 🧠 MindBridge – AI-Powered Student Mental Wellbeing Analysis

**MindBridge** is a full-stack Machine Learning application designed to analyze student wellbeing-related data and generate explainable predictions using Machine Learning and Explainable Artificial Intelligence (XAI).

The project combines a React-based frontend, Python FastAPI backend, trained Machine Learning models, and SHAP-based explanations to provide an interactive student wellbeing assessment.

Users can complete an assessment covering academic, personal, and lifestyle-related factors. The backend processes the submitted information through a trained Machine Learning pipeline and returns a prediction with explanations of the features influencing the model's output.

> **Note:** MindBridge is an educational and research-oriented project. Its predictions are not medical diagnoses or substitutes for professional mental health assessment.

---

## 🚀 Project Overview

MindBridge explores how Machine Learning can be applied to student wellbeing-related data.

The project covers the complete Machine Learning workflow, from Exploratory Data Analysis (EDA) and data preprocessing to model training, evaluation, model selection, deployment, and Explainable AI.

The application consists of three major components:

1. **Machine Learning:** Data analysis, preprocessing, model training, evaluation, and SHAP explanations.
2. **Backend:** FastAPI-based REST API for processing assessment responses and generating predictions.
3. **Frontend:** React-based interactive interface for collecting user responses and displaying prediction results.

---

## 🖥️ Application Screenshots

### 1. Home Page
![MindBridge Home Page](screenshots/homepage.png)

### 2. Student Assessment
![Student Assessment](screenshots/assessment.png)

### 3. Prediction Results
![Prediction Results](screenshots/results.png)

### 4. SHAP Explainability
![SHAP Explainability](screenshots/shap-explanation.png)

---

## ✨ Key Features

### 1. Interactive Student Assessment
- Multi-step assessment interface.
- Collection of academic and lifestyle-related information.
- Personal and wellbeing-related factors.
- Input validation.
- Interactive results presentation.

### 2. Machine Learning Prediction
- Multiple classification algorithms.
- Trained preprocessing and prediction pipeline.
- Prediction generation using the selected model.
- Prediction probability calculation.
- Integration with the FastAPI backend.

### 3. Explainable AI (XAI)
- SHAP-based model explanations.
- Individual prediction explanations.
- Feature contribution analysis.
- Identification of influential input features.
- Visual representation of feature impacts.

### 4. Results Dashboard
- Displays model predictions.
- Shows prediction probabilities.
- Visualizes influential features.
- Presents understandable model explanations.

### 5. Full-Stack Integration
- React frontend.
- Python FastAPI backend.
- REST API communication.
- Integration of trained Machine Learning models.

---

# 🧠 Machine Learning Implementation

The Machine Learning component is developed in the Jupyter Notebook:

**`notebooks/MindBridge.ipynb`**

The notebook contains the complete data analysis and model development workflow.

## 1. Dataset Overview

The project uses a student depression dataset containing academic, demographic, lifestyle, and wellbeing-related attributes.

| Dataset Information | Details |
|---|---|
| Total Rows | 27,901 |
| Total Columns | 18 |
| Target Variable | Depression |
| Problem Type | Binary Classification |

The target variable is `Depression`, representing two classes: 0 and 1.

## 2. Exploratory Data Analysis (EDA)

The notebook performs Exploratory Data Analysis to understand the dataset and identify patterns.

EDA includes:

- Dataset inspection and structure analysis.
- Data types and column analysis.
- Missing value analysis.
- Duplicate record detection and removal.
- Descriptive statistical analysis.
- Numerical feature distributions.
- Categorical feature distributions.
- Outlier analysis using the IQR method.
- Correlation analysis.
- Correlation heatmaps.
- Feature relationships with the target variable.
- Pair plots and visualizations.

Libraries used:

- Pandas
- NumPy
- Matplotlib
- Seaborn

## 3. Data Preprocessing

The dataset is prepared for Machine Learning using Scikit-learn.

The preprocessing workflow includes:

**Numerical Features:**
- Missing value imputation using median.
- Feature scaling using StandardScaler.

**Categorical Features:**
- Missing value imputation using most frequent values.
- One-Hot Encoding.
- Handling unknown categories using `handle_unknown="ignore"`.

A ColumnTransformer combines the numerical and categorical preprocessing steps.

## 4. Feature Selection

The model uses 13 input features:

- Gender
- Age
- Academic Pressure
- Work Pressure
- CGPA
- Study Satisfaction
- Sleep Duration
- Dietary Habits
- Degree
- Have you ever had suicidal thoughts?
- Work/Study Hours
- Financial Stress
- Family History of Mental Illness

**Target Variable:** `Depression`

## 5. Train-Test Split

The dataset is divided into training and testing sets.

- Training Data: 80%
- Testing Data: 20%
- Random State: 42
- Stratified Sampling: Enabled

Stratification maintains the target class distribution across both datasets.

## 6. Machine Learning Algorithms

Four classification algorithms are trained and compared.

| Algorithm | Purpose |
|---|---|
| Logistic Regression | Linear classification |
| Decision Tree | Tree-based classification |
| Random Forest | Ensemble learning |
| Support Vector Machine (SVM) | Margin-based classification |

The notebook evaluates these algorithms using training data and compares their performance on the testing data.

## 7. Hyperparameter Tuning

GridSearchCV is used to tune Logistic Regression hyperparameters.

Parameters explored:

- C: 0.01, 0.1, 1, 10, 100
- Penalty: L1 and L2
- Cross-validation: 5-fold StratifiedKFold
- Scoring Metric: F1 Score

The notebook records the best configuration and its evaluation results.

The documented tuned Logistic Regression results are:

| Metric | Result |
|---|---:|
| Testing Accuracy | 84.55% |
| F1 Score | 0.8702 |
| ROC-AUC | 0.9186 |
| Best Cross-Validation F1 | 0.8726 |

These results refer specifically to the tuned Logistic Regression experiment, not necessarily the final selected model.

## 8. Model Evaluation and Comparison

The four classification models are compared using:

- Accuracy
- Precision
- Recall
- F1 Score
- ROC-AUC
- Confusion Matrix
- Classification Report

Three-fold Stratified Cross-Validation is also used to compare model performance.

The final selected pipeline is saved based on the notebook's model comparison workflow.

## 9. Explainable AI – SHAP

MindBridge integrates SHAP (SHapley Additive exPlanations) to understand how the selected Machine Learning model generates predictions.

The notebook includes:

- SHAP background data generation.
- SHAP explainer creation.
- Feature contribution analysis.
- SHAP Beeswarm Plot.
- SHAP Feature Importance Plot.
- SHAP Waterfall Plot.

SHAP helps explain how individual features contribute to a model's output.

The application uses these explanations to make predictions more interpretable.

**Important:** Feature contributions represent learned model behavior, not proof of causation or clinical significance.

---

# 🏗️ System Architecture

MindBridge follows a frontend-backend architecture with an integrated Machine Learning pipeline.

```text
                USER
                  |
                  v
          REACT FRONTEND
                  |
          Student Assessment
                  |
                  v
          FASTAPI BACKEND
                  |
          Input Processing
                  |
                  v
        SAVED ML PIPELINE
                  |
                  v
        SELECTED ML MODEL
                  |
             Prediction
                  |
                  v
            SHAP EXPLAINER
                  |
         Feature Contributions
                  |
                  v
           JSON RESPONSE
                  |
                  v
          REACT DASHBOARD
                  |
                  v
        RESULTS & EXPLANATIONS
```

---

# 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Lucide React

### Backend
- Python
- FastAPI
- Uvicorn

### Machine Learning
- Scikit-learn
- Pandas
- NumPy
- Joblib

### Explainable AI
- SHAP

### Data Visualization
- Matplotlib
- Seaborn

### Development Tools
- Jupyter Notebook / Google Colab
- Visual Studio Code
- Git
- GitHub

---

# 📂 Project Structure

```text
MindBridge/
│
├── backend/
│   ├── main.py
│   ├── mindbridge_best_model.pkl
│   ├── mindbridge_feature_names.pkl
│   ├── mindbridge_shap_background.pkl
│   └── mindbridge_shap_feature_names.pkl
│
├── notebooks/
│   └── MindBridge.ipynb
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

# ⚙️ Installation and Setup

Follow these steps to run MindBridge locally.

## Prerequisites

Install:

- Node.js and npm
- Python 3
- Git
- Visual Studio Code

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/MindBridge.git
```

Navigate to the project directory:

```bash
cd MindBridge
```

## 2. Setup Frontend

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 3. Setup Backend

Open another terminal:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the required dependencies:

```bash
python -m pip install fastapi uvicorn pandas numpy scikit-learn==1.6.1 joblib shap
```

Start the backend server:

```bash
python -m uvicorn main:app
```

Backend URL:

```text
http://127.0.0.1:8000
```

## 4. API Documentation

FastAPI provides interactive API documentation.

Open:

```text
http://127.0.0.1:8000/docs
```

---

# 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks backend availability |
| POST | `/predict` | Generates model prediction and SHAP explanations |

The prediction API processes assessment inputs and returns the prediction information required by the frontend.

---

# 📓 Machine Learning Notebook

The complete Machine Learning implementation is available here:

**[MindBridge.ipynb](notebooks/MindBridge.ipynb)**

The notebook covers:

1. Dataset loading and inspection.
2. Exploratory Data Analysis.
3. Data cleaning and preprocessing.
4. Feature selection.
5. Train-test splitting.
6. Machine Learning model training.
7. Hyperparameter tuning.
8. Model evaluation and comparison.
9. Cross-validation.
10. SHAP-based explainability.
11. Saving the selected model and supporting files.

The notebook was developed using Google Colab. Its dataset upload cell uses the Colab file-upload interface.

---

# 🔒 Privacy and Responsible Use

- The application processes sensitive wellbeing-related information.
- User responses should be handled with appropriate privacy safeguards.
- No real personal or sensitive information should be exposed in the public repository.
- API credentials and environment variables must not be committed to GitHub.
- Predictions should not be treated as medical diagnoses.

**Disclaimer:** MindBridge is an educational Machine Learning project. It is not a medical diagnostic system, does not replace professional mental health assessment, and should not be used to make clinical decisions.

---

# 🔮 Future Enhancements

- Improve Machine Learning model evaluation.
- Experiment with additional classification algorithms.
- Enhance SHAP visualizations.
- Add model performance monitoring.
- Improve frontend user experience.
- Implement secure authentication.
- Introduce privacy-preserving data management.
- Deploy the application using cloud services.

---

# 🎯 Project Objectives

The primary objective of MindBridge is to demonstrate the practical application of Machine Learning and Explainable AI in a full-stack web application.

The project integrates:

- Exploratory Data Analysis
- Data Preprocessing
- Machine Learning
- Predictive Analytics
- Model Evaluation
- Explainable Artificial Intelligence
- REST API Development
- Full-Stack Web Development

---

## 👩‍💻 Author

**Your Name**

GitHub: https://github.com/YOUR_USERNAME

---

⭐ If you find this project interesting, consider giving the repository a star!
