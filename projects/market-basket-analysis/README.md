# Market Basket Analysis

## Project Overview

This project focuses on analyzing customer purchasing patterns using Market Basket Analysis on haircare product transaction data from **PT XYZ**. The analysis aims to identify relationships between products that are frequently purchased together and generate insights that can support business strategies, particularly product bundling and cross-selling.

The FP-Growth algorithm was implemented to identify frequent itemsets and generate association rules based on customer transaction data.

## Project Objectives

- Identify products that are frequently purchased together.
- Discover purchasing patterns through association rules.
- Evaluate product relationships using Support, Confidence, and Lift.
- Generate business insights to support product bundling and cross-selling strategies.

## Dataset Overview

The dataset consists of haircare product transaction records from March to June 2026.

| Description | Value |
|---|---:|
| Transaction Period | March – June 2026 |
| Total Transactions | 6,133 |
| Minimum Support | 0.5% |
| Frequent Itemsets | 2,410 |
| Association Rules | 3,535 |

*Note: The original transaction dataset is confidential and is not publicly shared in this repository.*

## Methodology

The analysis was conducted through the following stages:

1. **Data Preparation**  
   Preparing and transforming transaction data into a format suitable for market basket analysis.

2. **Frequent Itemset Mining**  
   Applying the FP-Growth algorithm to identify combinations of products that frequently appear in transactions.

3. **Association Rule Generation**  
   Generating association rules to identify relationships between purchased products.

4. **Rule Evaluation**  
   Evaluating the generated rules using three main metrics:
   - **Support:** Measures how frequently a product combination appears in all transactions.
   - **Confidence:** Measures the likelihood of purchasing a consequent product when the antecedent product combination is purchased.
   - **Lift:** Measures the strength of the association between products compared with their independent occurrence.

5. **Data Visualization and Business Interpretation**  
   Visualizing the association patterns and interpreting the results to identify potential business opportunities.

## Key Results

The FP-Growth algorithm generated:

- 2,410 frequent itemsets.
- 3,535 association rules.
- Several product combinations with strong association values.

### Example of Association Rule

**Hair Food Strawberry Bath 1 kg + Hair Food Vanilla Bath 1 kg → Hair Food Chocolate Bath 1 kg**

| Metric | Result |
|---|---:|
| Support | 0.636% |
| Confidence | 82.98% |
| Lift | 75.96 |
| Number of Transactions | 39 |

This rule indicates a strong association between the three products within the analyzed transactions. Customers who purchased the Strawberry and Vanilla variants together were also highly likely to purchase the Chocolate variant.

*Association does not necessarily imply causation.*

## Data Visualization
