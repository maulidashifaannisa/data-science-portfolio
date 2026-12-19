# Rice Production Clustering Using K-Means and Fuzzy C-Means

## Project Overview

This project applies and compares two clustering algorithms, **K-Means** and **Fuzzy C-Means (FCM)**, to group 119 regencies and cities across Java Island based on rice production characteristics.

The analysis aims to identify regional patterns by considering agricultural production, harvested area, productivity, population, and rice production per capita. Both algorithms are evaluated to understand their clustering performance and differences in regional grouping.

## Objectives

- Identify patterns and similarities in rice production characteristics across regencies and cities in Java.
- Apply K-Means and Fuzzy C-Means clustering algorithms.
- Compare clustering performance using internal evaluation metrics.
- Analyze and interpret the characteristics of each resulting cluster.
- Visualize the clustering results using dimensionality reduction and geographical mapping.

## Dataset Description

The dataset contains information on **119 regencies and cities across Java Island**, with six columns consisting of one regional identifier and five numerical variables.

The numerical features include:

| Feature | Description |
|---|---|
| Harvested Area | Total harvested rice area (hectares) |
| Rice Productivity | Rice productivity (quintals per hectare) |
| Rice Production | Total rice production (tons) |
| Population | Total population |
| Rice Production per Capita | Rice production relative to population |

## Tools and Technologies

- Python
- Pandas
- NumPy
- Scikit-learn
- Scikit-fuzzy
- Matplotlib
- Seaborn
- Statsmodels
- Jupyter Notebook

## Methodology

The project follows these main analytical stages:

1. **Data Loading** – Importing the rice production dataset containing 119 regional observations.
2. **Data Cleaning** – Checking missing values, duplicate records, and numerical data formats.
3. **Exploratory Data Analysis** – Examining descriptive statistics, distributions, and relationships between variables.
4. **Data Standardization** – Applying StandardScaler to standardize numerical features.
5. **Multicollinearity Assessment** – Using the Variance Inflation Factor (VIF) to examine relationships among variables.
6. **Dimensionality Reduction** – Applying Principal Component Analysis (PCA) to retain at least 90% of cumulative explained variance.
7. **Clustering** – Applying K-Means and Fuzzy C-Means with three clusters.
8. **Model Evaluation** – Comparing clustering quality using Silhouette Score, Davies-Bouldin Index, and Calinski-Harabasz Index.
9. **Cluster Profiling and Visualization** – Examining regional characteristics and visualizing the resulting clusters.

## Model Evaluation Results

Both algorithms were evaluated using the same PCA-transformed feature space with three clusters.

| Evaluation Metric | K-Means | Fuzzy C-Means |
|---|---:|---:|
| Silhouette Score | 0.4489 | 0.2643 |
| Davies-Bouldin Index | 0.7573 | 1.2734 |
| Calinski-Harabasz Index | 73.2812 | 56.1729 |
| Computation Time (seconds) | 0.0780 | 0.0433 |

### Evaluation Insights

Based on the evaluation results:

- **K-Means** achieved a higher Silhouette Score, indicating better cluster separation.
- K-Means also obtained a lower Davies-Bouldin Index, indicating more compact and distinct clusters.
- K-Means achieved a higher Calinski-Harabasz Index, showing better-defined clustering structure.
- **Fuzzy C-Means** required less computation time in the recorded experiment.

Overall, K-Means demonstrated better clustering quality across the three internal evaluation metrics, while Fuzzy C-Means was faster in the recorded computation.

## Cluster Distribution

The resulting cluster membership distribution is as follows:

| Cluster | K-Means | Fuzzy C-Means |
|---|---:|---:|
| Cluster 0 | 78 regions | 49 regions |
| Cluster 1 | 37 regions | 23 regions |
| Cluster 2 | 4 regions | 47 regions |

The two algorithms produced different regional groupings, reflecting their different clustering approaches. K-Means assigns each observation to one cluster, while Fuzzy C-Means uses membership degrees to represent the degree of association with each cluster.

## Visualizations

The notebook includes several visualizations to support the analysis:

- Boxplots for outlier detection.
- Scatter plots for exploring relationships between population and rice production.
- PCA visualizations for examining cluster separation.
- Cluster distribution comparisons.
- Bar charts comparing K-Means and Fuzzy C-Means evaluation metrics.
- Cluster profiling visualizations.
- Geographical maps showing regional cluster distribution.

## Key Findings

- The analysis identified three clusters of regional rice production characteristics.
- K-Means achieved better results than Fuzzy C-Means based on the three clustering evaluation metrics.
- The cluster distribution differed considerably between the two algorithms.
- Cluster profiling provided an overview of regional differences in harvested area, rice productivity, production volume, population, and production per capita.

## Limitations

- The analysis covers 119 regencies and cities across Java Island.
- The clustering results depend on the selected features, preprocessing steps, and algorithm configurations.
- One regional observation was not successfully matched during geographical map visualization.
- Some K-Means cluster profiling values require further verification before being used for detailed regional interpretation.

## Repository Structure

```text
kmeans-fuzzy-cmeans-rice-clustering/
│
├── README.md
└── kmeans_fuzzy_cmeans_rice_clustering.ipynb
```

## Conclusion

This project demonstrates the application and comparison of K-Means and Fuzzy C-Means for regional clustering based on rice production characteristics.

Based on the recorded evaluation results, K-Means produced better cluster quality than Fuzzy C-Means across the three internal evaluation metrics. The analysis also highlights how different clustering algorithms can produce different regional groupings from the same dataset.

---

**Project Category:** Machine Learning | Unsupervised Learning | Clustering
