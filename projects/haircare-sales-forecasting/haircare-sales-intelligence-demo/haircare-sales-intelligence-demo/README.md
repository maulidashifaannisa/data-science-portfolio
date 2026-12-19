# Haircare Sales Intelligence Dashboard

An interactive sales analytics and forecasting dashboard built with Python and Streamlit. This public portfolio edition uses a **synthetic demonstration dataset**. It does not contain the original company transaction records.

## Project Scope

- Executive overview of sales activity
- Product, sub-brand, branch, and customer analysis
- Daily sales trend exploration
- ARIMA and XGBoost forecasting comparison
- 30-day sales forecast visualization

## Dataset Notice

All transaction records included in this repository are synthetically generated for demonstration and reproducibility. Names, invoices, products, branches, and values are fictitious. Results produced from this demo dataset are illustrative and must not be interpreted as the performance of the original company dataset.

## Models

- ARIMA (1, 0, 1)
- XGBoost Regressor with lag, rolling-window, and calendar features

The forecasting comparison file contains a chronological holdout period. The forecast file contains the subsequent 30-day XGBoost demonstration forecast.

## Run Locally

```bash
git clone <your-repository-url>
cd haircare-sales-intelligence-demo
python -m venv .venv
```

Activate the environment, then install dependencies:

```bash
pip install -r requirements.txt
streamlit run app.py
```

## Project Structure

```text
├── assets/
├── data/
│   ├── raw/                 # Synthetic demo transactions only
│   └── processed/           # Demo model comparison and forecast outputs
├── pages/
├── src/
├── app.py
├── requirements.txt
└── README.md
```

## Tools

Python, Pandas, NumPy, Streamlit, Plotly, Statsmodels, Scikit-learn, and XGBoost.
