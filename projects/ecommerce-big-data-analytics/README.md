# E-Commerce Sales Performance and Customer Behavior Analysis Using Apache Spark

## Project Overview

This project focuses on analyzing e-commerce transaction data to understand sales performance, product performance, regional transaction patterns, and customer purchasing behavior using Apache Spark.

The analysis applies Big Data processing techniques through PySpark and Spark SQL to process transaction records, perform data transformations, generate business insights, and explore customer behavior.

The dataset used in this project was obtained from Kaggle.

## Project Objectives

- Analyze e-commerce sales performance across product categories and regions.
- Identify top-performing products based on total revenue.
- Examine customer spending patterns and identify high-value customers.
- Analyze transaction distributions across different regions and days.
- Identify monthly revenue trends and month-over-month growth.
- Explore customer purchasing behavior, including first-time and repeat orders.
- Apply Apache Spark and PySpark for distributed data processing and analysis.

## Dataset Overview

The dataset contains e-commerce transaction records with information about:

- Order and customer identifiers.
- Product categories and product identifiers.
- Product prices, discounts, and quantities.
- Payment methods and transaction dates.
- Delivery time and shipping costs.
- Transaction regions and return status.
- Customer age and gender.
- Total transaction amount and profit margin.

| Dataset Information | Description |
|---|---|
| Data Source | Kaggle |
| Initial Records | 34,500 |
| Initial Columns | 17 |
| Transaction Period | September 2023 – September 2025 |
| Records After Preprocessing | 32,597 |

*Note: The original dataset is not included in this repository. Please refer to the original Kaggle dataset for data access.*

## Tools & Technologies

- Python
- Apache Spark
- PySpark
- Spark SQL
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Jupyter Notebook

## Methodology

### 1. Spark Session Initialization

Initializing Apache Spark using SparkSession and configuring memory and shuffle partition settings to support data processing.

### 2. Data Ingestion

Loading the e-commerce transaction dataset into Spark DataFrame using a predefined schema to ensure appropriate data types for each column.

### 3. Exploratory Data Analysis (EDA)

Performing descriptive statistical analysis and examining categorical variable distributions, including:

- Product categories.
- Payment methods.
- Transaction regions.
- Customer gender.
- Return status.

### 4. Data Cleaning and Preprocessing

Performing data quality checks and preprocessing, including:

- Checking duplicate records.
- Identifying missing values.
- Detecting outliers using the Interquartile Range (IQR) method.
- Filtering invalid transaction values.
- Excluding returned transactions from the subsequent sales analysis.

The initial dataset contained 34,500 records. After excluding 1,903 returned transactions, 32,597 records remained for further analysis.

### 5. Feature Engineering and Transformation

Creating additional analytical features, including customer generation categories and product-name mapping. Transaction dates are also transformed to support time-based analysis.

### 6. Caching Data

Applying Spark caching to support repeated analytical operations and improve processing efficiency.

### 7. Spark SQL Analysis

Using Spark SQL to analyze revenue across product categories and regions, as well as examine the relationship between discounts and sales performance.

### 8. Aggregation and Business Analysis

Performing several analytical tasks:

- Top 10 products based on total revenue.
- Top 5 customers with the highest spending.
- Transaction distribution and revenue by region.
- Transaction frequency by day of the week.
- Monthly sales revenue trends.

### 9. Window Function Analysis

Applying Spark Window Functions to explore more detailed business patterns:

- **ROW_NUMBER:** Identifying first-time transactions and repeat orders.
- **LAG:** Calculating month-over-month revenue growth.
- **DENSE_RANK:** Ranking the top three product categories in each region.

## Key Results and Findings

### 1. Product Performance

Electronics products dominated the top 10 products based on total revenue.

The highest-performing product was Monitor 4K, generating a total revenue of 233,631.06.

### 2. Customer Spending Analysis

The analysis identified the five customers with the highest total spending. The highest-spending customer generated a total spending value of 13,885.10 across 10 transactions.

### 3. Regional Sales Performance

The South region recorded the highest total revenue, reaching 1,203,853.24, while the Central region recorded the lowest total revenue among the five analyzed regions.

### 4. Transaction Activity

Thursday recorded the highest transaction frequency with 4,759 transactions, followed by Tuesday with 4,697 transactions.

### 5. Monthly Revenue Trend

The monthly revenue analysis showed fluctuations throughout the observation period. October 2023 recorded a month-over-month revenue increase of 72.33% compared with September 2023.

### 6. Regional Product Category Ranking

Electronics ranked first in total revenue across all five regions, followed by Home and Sports.

## Data Visualization

The project includes visualizations to support the analytical findings, such as:

- Descriptive statistical visualizations.
- Outlier detection using boxplots.
- Product revenue ranking charts.
- Customer spending analysis.
- Regional transaction and revenue visualizations.
- Transaction frequency by day of the week.
- Monthly sales revenue trend charts.

## Business Insights

The findings provide several potential business applications:

- **Product Strategy:** Prioritize high-revenue products when planning product promotions.
- **Customer Management:** Identify high-value customers as potential targets for customer retention programs.
- **Regional Strategy:** Evaluate differences in regional sales performance to support regional marketing decisions.
- **Operational Planning:** Use transaction frequency patterns to understand periods of higher transaction activity.
- **Revenue Monitoring:** Monitor monthly revenue changes to support sales performance evaluation.
- **Customer Retention:** Distinguish first-time and repeat orders to better understand customer purchasing behavior.

## Project Scope and Limitations

This project focuses on descriptive and exploratory analysis of e-commerce transaction data using Apache Spark.

The analysis provides insights into historical transaction patterns and potential business opportunities. The findings do not establish causal relationships between variables.

## Project Information

| Category | Details |
|---|---|
| Project Type | Academic / Independent Project |
| Domain | E-Commerce Analytics |
| Main Technology | Apache Spark |
| Programming Language | Python |
| Data Source | Kaggle |

---

**Project Focus:** Big Data Analytics | E-Commerce Analytics | Customer Behavior Analysis
