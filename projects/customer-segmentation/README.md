# Customer Segmentation Using RFM Analysis and K-Means Clustering

**Customer Segmentation Based on RFM Analysis and Purchasing Behavior at PT Kreatif Maju Bersama**

## Project Overview

This project focuses on customer segmentation using transaction data from PT Kreatif Maju Bersama. The main objective is to identify groups of customers based on their purchasing behavior and transaction characteristics.

The analysis applies Recency, Frequency, and Monetary (RFM) analysis combined with K-Means Clustering to discover meaningful customer segments. The results can provide insights into customer purchasing patterns and support data-driven business strategies.

## Project Objectives

- Analyze customer purchasing behavior based on historical transaction data.
- Identify customer characteristics using RFM analysis.
- Apply K-Means Clustering to group customers with similar purchasing patterns.
- Evaluate clustering performance using clustering evaluation metrics.
- Interpret customer segments to support business decision-making.

## Dataset Overview

The dataset consists of historical haircare product sales transactions from PT Kreatif Maju Bersama.

The analysis focuses on customer transaction records and purchasing characteristics.

**Data information:**
- Data source: Company transaction data.
- Business domain: Haircare product sales.
- Data type: Transactional data.
- Analysis unit: Customer.

*Note: The original company dataset is not included in this public repository to maintain data confidentiality.*

## Methodology

### 1. Data Preprocessing

The initial stage involves preparing transaction data before performing customer segmentation.

Activities include:
- Data cleaning and validation.
- Handling transaction records.
- Identifying customer identifiers.
- Preparing customer-level features.

### 2. RFM Analysis

RFM analysis is used to understand customer behavior through three main dimensions:

| Variable | Description |
|---|---|
| Recency | Measures how recently a customer made a transaction. |
| Frequency | Measures how frequently a customer makes transactions. |
| Monetary | Measures the total monetary value of customer transactions. |

### 3. Purchasing Behavior Analysis

In addition to RFM variables, purchasing behavior can be explored through additional customer characteristics, including:

- Number of unique products purchased.
- Average quantity per invoice.
- Number of unique subbrands purchased.

### 4. K-Means Clustering

K-Means Clustering is applied to group customers based on similarities in their purchasing characteristics.

The clustering process involves:
- Feature preparation and scaling.
- Determining the number of clusters.
- Model implementation.
- Cluster profiling and interpretation.

### 5. Model Evaluation

Clustering performance is evaluated using the following metrics:

- Silhouette Score.
- Davies-Bouldin Index (DBI).
- Calinski-Harabasz Index (CHI).

These metrics help assess cluster separation, compactness, and overall clustering quality.

## Clustering Results

The final RFM clustering model produced two customer segments.

| Cluster | Number of Customers | Median Monetary Value |
|---|---:|---:|
| Cluster 0 | 821 | Rp1,220,000 |
| Cluster 1 | 482 | Rp10,314,500 |

The results indicate differences in customer monetary characteristics between the two clusters.

Cluster profiling is used to further understand the purchasing behavior of each customer group.

## Tools and Technologies

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- Jupyter Notebook

## Business Insights

Customer segmentation provides a structured way to understand differences in customer purchasing behavior.

The resulting segments can support business initiatives such as:

- Developing customer-specific marketing strategies.
- Identifying customers with higher transaction values.
- Designing customer retention programs.
- Supporting data-driven promotional decisions.

## Project Information

| Category | Details |
|---|---|
| Project Name | Customer Segmentation |
| Organization | PT Kreatif Maju Bersama |
| Project Type | Data Science Project |
| Domain | Customer Analytics |
| Main Method | RFM Analysis and K-Means Clustering |
| Programming Language | Python |

## Disclaimer

This project was developed for academic and analytical purposes using company transaction data. Original transaction records are not publicly distributed in this repository to protect company data confidentiality.

---

**Customer Segmentation Project — Data Science Portfolio**
