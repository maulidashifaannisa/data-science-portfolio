# Global Temperature Anomaly Trend Analysis Using Polynomial Regression and Numerical Methods

## Project Overview

This project focuses on analyzing global temperature anomaly trends using historical climate data from NASA GISS (Goddard Institute for Space Studies).

The analysis examines annual temperature anomalies over time and applies cubic polynomial regression to model the historical temperature trend. Furthermore, numerical methods, including Newton-Raphson and Bisection, are implemented to estimate when the fitted model reaches a temperature anomaly threshold of 1.5°C.

This project combines climate data analysis, mathematical modeling, and numerical computation to explore historical global temperature changes.

## Project Objectives

- Analyze historical global annual temperature anomaly trends.
- Explore changes in temperature anomalies over the observation period.
- Develop a cubic polynomial regression model to represent the temperature trend.
- Evaluate model performance using statistical evaluation metrics.
- Apply Newton-Raphson and Bisection methods to estimate the year when the modeled temperature anomaly reaches 1.5°C.
- Compare the convergence behavior of the two numerical methods.

## Dataset Overview

The dataset used in this project is obtained from NASA GISS Surface Temperature Analysis.

| Dataset Information | Description |
|---|---|
| Data Source | NASA GISS |
| Dataset File | GLB.Ts+dSST.csv |
| Main Variables | Year and J-D |
| J-D Variable | Annual Mean Temperature Anomaly |
| Measurement Unit | Degrees Celsius (°C) |
| Target Anomaly | 1.5°C |

The analysis uses the `Year` variable as the time reference and `J-D` as the annual temperature anomaly indicator.

**Data Source:** [NASA GISS Surface Temperature Analysis](https://data.giss.nasa.gov/gistemp/)

## Tools & Technologies

- Python
- Pandas
- NumPy
- Matplotlib
- Scikit-learn
- SciPy
- Jupyter Notebook

## Methodology

### 1. Data Loading

Loading the global temperature dataset from NASA GISS using Pandas and examining its structure, dimensions, and data types.

### 2. Data Cleaning and Preprocessing

Preparing the dataset for analysis through the following steps:

- Checking missing values.
- Converting the `Year` variable into a numerical format.
- Selecting the `Year` and `J-D` variables.
- Removing non-numeric values from the annual temperature anomaly column.
- Preparing the cleaned observations for regression modeling.

### 3. Exploratory Data Analysis (EDA)

Visualizing the historical annual temperature anomaly trend to understand changes in global temperature over time.

A time-series line chart is used to observe the general direction and fluctuations of annual temperature anomalies.

### 4. Cubic Polynomial Regression

Applying a third-degree polynomial regression model to represent the relationship between time and annual temperature anomalies.

The model is expressed as:

P(t) = a₀ + a₁t + a₂t² + a₃t³

Where:

- P(t) represents the estimated temperature anomaly.
- t represents the normalized year.
- a₀, a₁, a₂, and a₃ are the regression coefficients.

The year variable is normalized by subtracting the initial observation year to improve numerical stability during model fitting.

### 5. Model Evaluation

Evaluating the cubic polynomial regression model using:

- **R-squared (R²):** Measures how well the model explains the variation in temperature anomalies.
- **Root Mean Squared Error (RMSE):** Measures the average magnitude of prediction errors.
- **Akaike Information Criterion (AIC):** Provides a criterion for evaluating model fit while considering model complexity.

### 6. Numerical Root-Finding Methods

Using the fitted cubic polynomial model to formulate an equation for the target temperature anomaly of 1.5°C:

f(t) = P(t) - 1.5 = 0

Two numerical methods are implemented to estimate the root of the equation.

**Newton-Raphson Method**

Uses the derivative of the polynomial function to iteratively approximate the root. The initial value used in the notebook is t = 150.

**Bisection Method**

Uses an interval-based approach to locate the root. The initial interval used in the notebook is t = 150 to t = 200.

Both methods use a numerical tolerance to determine convergence.

### 7. Numerical Method Comparison

Comparing Newton-Raphson and Bisection based on their iterative convergence behavior and estimated root values.

The comparison illustrates the differences between derivative-based and interval-based numerical root-finding approaches.

## Key Analysis Components

The notebook covers the following analytical components:

1. Historical global temperature anomaly analysis.
2. Cubic polynomial regression modeling.
3. Regression model evaluation using R², RMSE, and AIC.
4. Temperature anomaly threshold estimation at 1.5°C.
5. Newton-Raphson root-finding implementation.
6. Bisection root-finding implementation.
7. Numerical convergence comparison.

## Data Visualization

The project includes visualizations to support the analysis:

- **Global Temperature Anomaly Trend:** Displays annual temperature anomaly changes over the observation period.
- **Cubic Polynomial Regression Fitting:** Compares actual temperature anomaly observations with the fitted regression curve.
- **Numerical Method Convergence Comparison:** Illustrates the iterative approximation process of Newton-Raphson and Bisection.

## Key Insights and Applications

The analysis provides an opportunity to:

- Understand historical patterns in global temperature anomalies.
- Examine how polynomial regression can represent long-term temperature trends.
- Explore the application of numerical methods in climate-related mathematical modeling.
- Compare the convergence characteristics of Newton-Raphson and Bisection.
- Demonstrate how mathematical models can be used to estimate when a specified temperature anomaly threshold is reached.

The estimated threshold year is a mathematical result derived from the fitted historical model, not an official climate projection or a definitive prediction of future global warming.

## Project Limitations

- The analysis relies on historical annual temperature anomaly data.
- A cubic polynomial may not fully represent the complexity of long-term climate dynamics.
- Threshold estimation depends on the fitted model and selected numerical parameters.
- The estimated 1.5°C threshold year should not be interpreted as an official climate forecast.
- Numerical results depend on the consistency of regression coefficients used in the root-finding calculations.

## Project Information

| Category | Details |
|---|---|
| Project Type | Academic Project |
| Domain | Climate Data Analysis |
| Data Source | NASA GISS |
| Regression Model | Cubic Polynomial Regression |
| Numerical Methods | Newton-Raphson and Bisection |
| Programming Language | Python |

---

**Project Focus:** Climate Data Analysis | Polynomial Regression | Numerical Methods | Temperature Trend Analysis
