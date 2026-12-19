# Clustering Regencies and Cities in Java Based on Rice Production Characteristics Using DBSCAN

## Project Overview

This project focuses on grouping regencies and cities across Java Island based on rice production characteristics using the Density-Based Spatial Clustering of Applications with Noise (DBSCAN) algorithm.

The analysis utilizes agricultural and demographic indicators to identify regional patterns and similarities. DBSCAN was selected because it can identify clusters based on data density and detect observations that do not belong to any cluster (noise).

The project applies data preprocessing, parameter optimization, clustering evaluation, cluster profiling, and visualization to understand the distribution of regional characteristics.

## Project Objectives

- Identify regional patterns based on rice production characteristics.
- Group regencies and cities with similar agricultural and demographic conditions.
- Apply DBSCAN to identify density-based clusters.
- Detect regions with distinct characteristics through noise identification.
- Evaluate clustering results using internal validation metrics.
- Visualize and interpret the resulting regional clusters.

## Dataset Overview

The dataset contains regional agricultural and demographic information from regencies and cities across Java Island.

| Dataset Information | Description |
|---|---|
| Number of Observations | 119 regencies/cities |
| Number of Original Columns | 6 |
| Main Agricultural Indicators | Harvested Area, Rice Productivity, Rice Production |
| Demographic Indicator | Population |
| Additional Indicator | Rice Production per Capita |
| Geographic Coverage | Java Island |

### Variables Used

The dataset includes the following variables:

- Regency/City Name
- Rice Harvested Area (Hectares)
- Rice Productivity (Quintals per Hectare)
- Total Rice Production (Tons)
- Population
- Rice Production per Capita

For the DBSCAN clustering process, three main features were selected:

1. Rice Harvested Area
2. Rice Productivity
3. Population

*Note: The original dataset is not included in this repository.*

## Tools & Technologies

- Python
- Pandas
- NumPy
- Scikit-learn
- Matplotlib
- Jupyter Notebook

## Methodology

### 1. Data Loading

Importing the dataset and examining its structure, dimensions, data types, and initial observations.

### 2. Data Cleaning and Preprocessing

Performing data quality checks, including:

- Checking missing values.
- Identifying duplicate regional records.
- Converting numerical variables into appropriate data types.
- Checking zero values in agricultural indicators.
- Preparing the selected features for clustering.

### 3. Exploratory Data Analysis (EDA)

Exploring the characteristics and distributions of the dataset through:

- Descriptive statistical analysis.
- Distribution histograms.
- Boxplots for outlier identification.
- Correlation matrix visualization.

### 4. Feature Selection

Selecting three main variables for clustering:

- Rice Harvested Area.
- Rice Productivity.
- Population.

### 5. Data Transformation and Scaling

Applying Log Transformation using `log1p` to reduce data skewness and RobustScaler to scale the selected features.

This preprocessing approach helps reduce the influence of extreme values when calculating distances during DBSCAN clustering.

### 6. DBSCAN Parameter Optimization

Evaluating multiple combinations of `eps` and `min_samples` parameters to identify suitable clustering configurations.

A total of 285 parameter combinations were evaluated. Candidate configurations were filtered based on the number of clusters and the proportion of noise observations.

### 7. Clustering Evaluation

Evaluating the clustering results using:

- **Silhouette Score:** Measures the separation and compactness of clusters.
- **Davies-Bouldin Index:** Evaluates similarity between clusters.
- **Calinski-Harabasz Index:** Measures the ratio of between-cluster dispersion to within-cluster dispersion.

### 8. Final Clustering and Cluster Profiling

Applying the selected DBSCAN configuration and examining the characteristics of each resulting cluster using descriptive statistics, particularly median values.

### 9. Data Visualization

Creating visualizations to understand the resulting cluster patterns and regional distributions.

## Clustering Results

The parameter optimization process selected the following DBSCAN configuration:

| Parameter | Value |
|---|---:|
| Epsilon (eps) | 0.85 |
| Minimum Samples | 8 |
| Number of Clusters | 2 |
| Number of Noise Observations | 21 |

### Cluster Distribution

The final clustering results consist of two clusters and a group of noise observations.

| Cluster | Number of Regions | Percentage |
|---|---:|---:|
| Cluster 1 | 88 | 73.95% |
| Cluster 2 | 10 | 8.40% |
| Noise | 21 | 17.65% |
| **Total** | **119** | **100%** |

### Clustering Evaluation

| Evaluation Metric | Result |
|---|---:|
| Silhouette Score (All Observations) | 0.3354 |
| Silhouette Score (Without Noise) | 0.5370 |
| Davies-Bouldin Index (Without Noise) | 0.5558 |
| Calinski-Harabasz Index (Without Noise) | 63.3474 |

The evaluation results indicate that the non-noise observations form two reasonably separated clusters based on the selected features.

## Cluster Interpretation

### Cluster 1

Cluster 1 consists of 88 regions and generally represents areas with larger rice harvested areas and higher rice production.

The median characteristics include:

- Rice Harvested Area: 51,259.5 hectares.
- Rice Productivity: 55.095 quintals/hectare.
- Population: 1,210,500 people.
- Total Rice Production: 285,272.5 tons.

### Cluster 2

Cluster 2 consists of 10 regions and generally represents areas with smaller rice harvested areas and lower total rice production, despite having a higher median productivity than Cluster 1.

The median characteristics include:

- Rice Harvested Area: 965.5 hectares.
- Rice Productivity: 59.005 quintals/hectare.
- Population: 223,727 people.
- Total Rice Production: 5,862.5 tons.

### Noise

The noise group consists of 21 regions that do not meet the density requirements to be assigned to either cluster.

These observations have varying characteristics and are treated separately rather than being considered as an additional cluster.

## Data Visualization

The project includes several visualizations to support the analysis:

- Distribution plots of numerical variables.
- Boxplots for outlier detection.
- Correlation heatmap.
- Median comparison across clusters.
- Scatter plot of harvested area and population.
- Boxplots comparing cluster characteristics.
- Three-dimensional clustering visualization.
- PCA 3D visualization.
- Geographic cluster distribution map across Java Island.

## Business and Regional Insights

The clustering results provide several insights:

- **Agricultural Characteristics:** Identify regions with similar rice harvested areas and productivity levels.
- **Regional Comparison:** Compare agricultural characteristics between regions with different population sizes.
- **Production Planning:** Support further evaluation of regional agricultural conditions.
- **Regional Prioritization:** Help identify areas with distinct characteristics that may require additional examination.
- **Data-Driven Decisions:** Provide an analytical basis for understanding regional agricultural patterns.

## Project Limitations

- The analysis is based on the available agricultural and demographic indicators.
- DBSCAN results are sensitive to parameter selection and feature scaling.
- Noise observations are not assigned to any cluster.
- The clustering results describe similarities in the selected variables and do not directly measure regional food security or agricultural welfare.
- One regional record could not be matched to the geographic boundary dataset during map visualization.

## Project Information

| Category | Details |
|---|---|
| Project Type | Academic Project |
| Domain | Data Mining |
| Algorithm | DBSCAN |
| Data Processing | Log Transformation and RobustScaler |
| Geographic Scope | Java Island |
| Programming Language | Python |

---

**Project Focus:** Data Mining | Density-Based Clustering | Agricultural Data Analysis | Regional Analytics
