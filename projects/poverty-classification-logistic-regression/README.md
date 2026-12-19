# Provincial Poverty Classification and Determinant Analysis in Indonesia Using Logistic Regression

## Project Overview

This project focuses on classifying provincial poverty levels in Indonesia using Logistic Regression. The analysis explores several socioeconomic indicators to examine their relationship with poverty classification.

The target variable is created by converting the percentage of the poor population into a binary classification based on the median value. Provinces are then classified into two categories: **Not Poor (0)** and **Poor (1)**.

In addition to classification, the project applies feature selection using Mutual Information to identify the indicators that provide the most relevant information for distinguishing between the two classes.

## Project Objectives

- Analyze socioeconomic indicators related to poverty levels across Indonesian provinces.
- Develop a binary classification model using Logistic Regression.
- Identify relevant predictors through Mutual Information feature selection.
- Evaluate the model using classification metrics and ROC-AUC.
- Interpret model coefficients and odds ratios to understand the direction of predictor relationships.

## Dataset

The analysis uses a dataset stored in `kemiskinan.csv`, containing provincial socioeconomic indicators.

The dataset covers **38 provinces in Indonesia** and includes the following predictor variables:

| No. | Feature |
|---|---|
| 1 | Internet Access |
| 2 | Average Years of Schooling |
| 3 | Number of Unemployed |
| 4 | Net Income of Casual Workers |
| 5 | Population Growth Rate |
| 6 | Percentage of Health Complaints |
| 7 | Percentage of Households Owning Their Homes |
| 8 | Monthly Expenditure per Capita |
| 9 | Annual Inflation |
| 10 | PLN Electricity Access |

The target variable, `Kemiskinan_biner`, is generated from the percentage of the poor population using the median as the classification threshold.

> **Note:** The dataset is used for academic analysis. The target classification represents the threshold-based grouping applied in this project, not an official poverty status determination.

## Methodology

The project follows these main stages:

1. **Data Preparation**  
   Load the dataset, inspect its structure, and convert selected numerical columns into appropriate numeric formats.

2. **Target Variable Construction**  
   Convert the poverty percentage into a binary target using the median threshold.

3. **Data Preprocessing**  
   Apply feature scaling using StandardScaler to standardize numerical predictors.

4. **Feature Selection**  
   Use SelectKBest with Mutual Information to identify the three most informative features.

5. **Model Development**  
   Split the data into training and testing sets using an 80:20 ratio, then build a Logistic Regression model.

6. **Model Interpretation**  
   Examine model coefficients and Odds Ratios to understand the relationship between predictors and the predicted class.

7. **Model Evaluation**  
   Evaluate classification performance using a confusion matrix, classification report, and ROC-AUC score.

## Feature Selection Results

The Mutual Information feature selection process identified the following three highest-scoring predictors:

| Feature | Mutual Information Score |
|---|---:|
| Internet Access | 0.261491 |
| Number of Unemployed | 0.162912 |
| Percentage of Health Complaints | 0.125462 |

These features provide the highest Mutual Information scores among the ten predictors evaluated in the notebook.

## Preliminary Model Evaluation

The Logistic Regression model produced the following evaluation results in the current notebook:

| Metric | Result |
|---|---:|
| Accuracy | 0.38 |
| ROC-AUC | 0.667 |
| Recall – Class 0 (Not Poor) | 1.00 |
| Recall – Class 1 (Poor) | 0.17 |

The results indicate that the model identifies class 0 more effectively than class 1. Its ability to identify the Poor category remains limited, as reflected by the low recall value.

**Important:** These results are preliminary. The notebook contains a preprocessing inconsistency: the scaled dataset (`df_scaled`) is created before the later preprocessing steps, while the model still uses `df_scaled`. Therefore, the evaluation results should be recalculated after correcting the preprocessing workflow.

## Tools & Technologies

- Python
- Pandas
- NumPy
- Scikit-learn
- Logistic Regression
- StandardScaler
- SelectKBest
- Mutual Information
- Matplotlib
- Seaborn
- Jupyter Notebook

## Project Structure

```text
poverty-classification-logistic-regression/
│
├── README.md
├── poverty_classification_logistic_regression.ipynb
└── kemiskinan.csv
```

*The dataset file is not included in the public repository unless its publication permission has been confirmed.*

## Conclusion

This project demonstrates the application of Logistic Regression to provincial poverty classification using socioeconomic indicators.

Mutual Information identifies internet access, the number of unemployed people, and the percentage of health complaints as the three highest-scoring features in the selection process.

However, the preliminary evaluation shows that the model still has difficulty identifying the Poor category. Further improvements to preprocessing and model development are needed before drawing conclusions about the model's final performance.

---

**Project Type:** Academic Data Science Project  
**Domain:** Social and Economic Data Analysis  
**Method:** Logistic Regression and Mutual Information Feature Selection
