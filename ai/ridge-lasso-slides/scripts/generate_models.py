"""
Reproducible synthetic housing dataset and Ridge/Lasso model generator.
Uses the exact objective normalization from the presentation:
  - Ordinary Linear Regression: J(w,b) = 1/(2m) * sum((y_hat - y)^2)
  - Ridge:                      J(w,b) = 1/(2m) * [sum((y_hat - y)^2) + lambda * sum(w_j^2)]
    -> scikit-learn Ridge alpha = lambda
  - Lasso:                      J(w,b) = 1/(2m) * [sum((y_hat - y)^2) + lambda * sum(|w_j|)]
    -> scikit-learn Lasso alpha = lambda / (2 * m)
"""

import json
import os
import numpy as np
from sklearn.model_selection import train_test_split, KFold, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

SEED = 42
rng = np.random.default_rng(SEED)

# 1. Generate synthetic housing dataset (n = 160)
N_SAMPLES = 160

area = rng.normal(135, 38, N_SAMPLES).clip(45, 280)
# Rooms strongly correlated with area (multicollinearity)
rooms = np.round(area / 38.0 + rng.normal(0.2, 0.45, N_SAMPLES)).clip(1, 8)
location = rng.uniform(2.0, 9.8, N_SAMPLES)
age = rng.uniform(0, 45, N_SAMPLES)
condition = (9.5 - 0.12 * age + rng.normal(0, 1.3, N_SAMPLES)).clip(1.0, 10.0)
garden = (0.35 * area + rng.normal(10, 18, N_SAMPLES)).clip(0, 150)
noise = rng.normal(0, 1.0, N_SAMPLES)  # Pure synthetic noise feature

# True underlying price in $1,000s
# Note: age has a negative relationship with price
true_price = (
    18.0
    + 0.85 * area
    + 6.5 * rooms
    + 11.5 * location
    - 0.95 * age
    + 4.2 * condition
    + 0.18 * garden
    + rng.normal(0, 14.0, N_SAMPLES)  # observation noise
)

feature_names = ["area", "rooms", "location", "age", "condition", "garden", "noise"]
X = np.column_stack([area, rooms, location, age, condition, garden, noise])
y = true_price

# 2. Train / Test split (75% train -> m = 120, 25% test -> 40)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=SEED
)
m_train = X_train.shape[0]

# Pick a clean held-out house from X_test for Slide 02 & Slide 15
hero_idx = 3
hero_features = {
    name: round(float(X_test[hero_idx, j]), 1)
    for j, name in enumerate(feature_names)
}
hero_features["rooms"] = int(round(X_test[hero_idx, 1]))
hero_actual = round(float(y_test[hero_idx]), 1)

# 3. Fit StandardScaler on training data only
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# 4. Discrete lambda grid for interactive laboratory & coefficient paths
lambda_grid = [0, 1, 5, 20, 80, 200, 400, 700, 1100, 1600, 2400, 3500]

ridge_path = []
lasso_path = []

kf = KFold(n_splits=5, shuffle=True, random_state=SEED)

def eval_model(model, lam_val):
    model.fit(X_train_scaled, y_train)
    pred_train = model.predict(X_train_scaled)
    pred_test = model.predict(X_test_scaled)
    
    # Use Pipeline with StandardScaler inside CV to prevent data leakage
    pipe = Pipeline([("scaler", StandardScaler()), ("model", model)])
    cv_scores_pipe = cross_val_score(
        pipe, X_train, y_train,
        cv=kf, scoring="neg_root_mean_squared_error"
    )
    cv_rmse = float(-np.mean(cv_scores_pipe))

    coefs = [round(float(c), 4) for c in model.coef_]
    non_zero = int(np.sum(np.abs(model.coef_) > 1e-7))
    hero_pred = float(model.predict(X_test_scaled[hero_idx:hero_idx+1])[0])

    return {
        "lambda": lam_val,
        "weights": coefs,
        "bias": round(float(model.intercept_), 4),
        "nonZeroCount": non_zero,
        "trainRmse": round(float(root_mean_squared_error(y_train, pred_train)), 3),
        "valRmse": round(cv_rmse, 3),
        "testRmse": round(float(root_mean_squared_error(y_test, pred_test)), 3),
        "testMae": round(float(mean_absolute_error(y_test, pred_test)), 3),
        "testR2": round(float(r2_score(y_test, pred_test)), 4),
        "heroPred": round(hero_pred, 2),
    }

for lam in lambda_grid:
    if lam == 0:
        ols = LinearRegression()
        res_ols = eval_model(ols, 0)
        ridge_path.append(res_ols)
        lasso_path.append(res_ols)
    else:
        ridge_m = Ridge(alpha=float(lam), random_state=SEED)
        lasso_m = Lasso(alpha=float(lam) / (2.0 * m_train), max_iter=10000, random_state=SEED)
        ridge_path.append(eval_model(ridge_m, lam))
        lasso_path.append(eval_model(lasso_m, lam))

# 5. Select best Ridge and Lasso by 5-fold CV RMSE
best_ridge = min(ridge_path[1:], key=lambda d: d["valRmse"])
best_lasso = min(lasso_path[1:], key=lambda d: d["valRmse"])
ols_entry = ridge_path[0]

# Re-fit best models to get full test predictions for Slide 14
ols_final = Pipeline([("scaler", StandardScaler()), ("model", LinearRegression())])
ols_final.fit(X_train, y_train)

ridge_final = Pipeline([("scaler", StandardScaler()), ("model", Ridge(alpha=float(best_ridge["lambda"]), random_state=SEED))])
ridge_final.fit(X_train, y_train)

lasso_final = Pipeline([("scaler", StandardScaler()), ("model", Lasso(alpha=float(best_lasso["lambda"]) / (2.0 * m_train), max_iter=10000, random_state=SEED))])
lasso_final.fit(X_train, y_train)

test_scatter = []
p_ols = ols_final.predict(X_test)
p_ridge = ridge_final.predict(X_test)
p_lasso = lasso_final.predict(X_test)

for i in range(len(y_test)):
    test_scatter.append({
        "actual": round(float(y_test[i]), 2),
        "ols": round(float(p_ols[i]), 2),
        "ridge": round(float(p_ridge[i]), 2),
        "lasso": round(float(p_lasso[i]), 2),
    })

output = {
    "meta": {
        "seed": SEED,
        "nTotal": N_SAMPLES,
        "mTrain": m_train,
        "nTest": len(y_test),
        "featureNames": feature_names,
        "lambdaGrid": lambda_grid,
    },
    "scaler": {
        "means": [round(float(v), 3) for v in scaler.mean_],
        "stds": [round(float(v), 3) for v in scaler.scale_],
    },
    "sampleRows": [
        {
            "area": round(float(X_train[i, 0]), 0),
            "rooms": int(round(X_train[i, 1])),
            "location": round(float(X_train[i, 2]), 1),
            "age": round(float(X_train[i, 3]), 0),
            "condition": round(float(X_train[i, 4]), 1),
            "garden": round(float(X_train[i, 5]), 0),
            "price": round(float(y_train[i]), 1),
        }
        for i in range(6)
    ],
    "heroHouse": {
        "features": hero_features,
        "actualPrice": hero_actual,
        "olsPred": ols_entry["heroPred"],
        "ridgePred": best_ridge["heroPred"],
        "lassoPred": best_lasso["heroPred"],
    },
    "ols": ols_entry,
    "bestRidge": best_ridge,
    "bestLasso": best_lasso,
    "ridgePath": ridge_path,
    "lassoPath": lasso_path,
    "testScatter": test_scatter,
}

os.makedirs("src/data", exist_ok=True)
with open("src/data/models.json", "w", encoding="utf-8") as f:
    json.dump(output, f, indent=2)

print("Generated src/data/models.json successfully!")
print(f"Hero house actual: ${hero_actual}k | OLS: ${ols_entry['heroPred']}k | Ridge(lam={best_ridge['lambda']}): ${best_ridge['heroPred']}k | Lasso(lam={best_lasso['lambda']}): ${best_lasso['heroPred']}k")
print("OLS:", ols_entry["testRmse"], ols_entry["testR2"], "nonZero:", ols_entry["nonZeroCount"])
print("Best Ridge:", best_ridge["lambda"], best_ridge["testRmse"], best_ridge["testR2"], "nonZero:", best_ridge["nonZeroCount"])
print("Best Lasso:", best_lasso["lambda"], best_lasso["testRmse"], best_lasso["testR2"], "nonZero:", best_lasso["nonZeroCount"])
