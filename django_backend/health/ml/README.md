# ML Model Training and Integration

This directory contains the machine learning pipeline for dosha classification and cancer risk prediction.

## Directory Structure

```
health/ml/
├── data/              # Place your CSV dataset here
├── models/            # Trained models (joblib files) - auto-generated
├── scalers/           # Feature scalers and label encoders - auto-generated
├── train_models.py    # Training script
├── model_loader.py    # Model loading utilities
└── preprocessing.py   # Input preprocessing functions
```

## Quick Start

### 1. Place Your CSV File

Copy your CSV dataset to:
```
django_backend/health/ml/data/your_dataset.csv
```

### 2. Install ML Dependencies

Make sure you have all required packages:

```powershell
cd D:\Ayurveda_Project\django_backend
.\.venv\Scripts\Activate.ps1
.\.venv\Scripts\python.exe -m pip install scikit-learn pandas numpy joblib matplotlib
```

### 3. Train Models

Run the training script:

```powershell
.\.venv\Scripts\python.exe health/ml/train_models.py
```

The script will:
- Load your CSV file
- Automatically detect target columns (dosha and cancer risk)
- Train Random Forest, SVM, and Logistic Regression models
- Save the best models to `models/` directory
- Save feature scalers to `scalers/` directory

### 4. Use Trained Models

Once training is complete, the Django backend will automatically:
- Load models when the server starts
- Use them for predictions in `/api/analyze_dosha/` and `/api/predict_cancer/` endpoints

## CSV File Format

Your CSV should contain:
- **Feature columns**: Numeric columns representing Ayurvedic parameters and biomedical indicators
- **Dosha target**: Column with dosha classification (e.g., 'vata', 'pitta', 'kapha' or numeric 0,1,2)
- **Cancer risk target**: Column with cancer risk level (e.g., 'low', 'moderate', 'high' or binary 0,1)

### Example CSV Structure:

```
age,weight,height,bp_systolic,bp_diastolic,feature1,feature2,...,dominant_dosha,cancer_risk
25,70,170,120,80,0.5,0.3,...,vata,low
30,65,165,130,85,0.6,0.4,...,pitta,moderate
...
```

The training script will automatically:
- Detect numeric features
- Handle missing values
- Encode categorical targets
- Split data (80% train, 20% test)
- Train and evaluate models

## Model Selection

The system uses **Random Forest** by default (highest accuracy), with fallback to SVM or Logistic Regression if RF is not available.

## Customization

If your CSV has different column names, edit `train_models.py` and update:
- `target_dosha_col`: Column name for dosha classification
- `target_cancer_col`: Column name for cancer risk

Or the script will prompt you during training.

## Training Results

After training, check:
- `models/dosha_training_results.json`: Performance metrics for dosha models
- `models/cancer_training_results.json`: Performance metrics for cancer models
- `models/feature_names.json`: List of feature names used

## Troubleshooting

**Error: "No CSV file found"**
- Make sure your CSV is in `health/ml/data/` directory

**Error: "Module not found"**
- Install dependencies: `pip install scikit-learn pandas numpy joblib`

**Models not loading**
- Check that training completed successfully
- Verify `.joblib` files exist in `models/` directory
- Restart Django server after training



