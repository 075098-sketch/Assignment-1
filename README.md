
# BDMA Individual Assignment 1

## Retail Store Data Management and Business Analytics Using MongoDB

## 1. Project Overview

This project demonstrates the application of MongoDB in retail data management, data cleaning, validation and business analytics using a synthetically generated retail dataset.

## 2. Project Objectives

- Develop a structured NoSQL database.
- Understand relationships between collections.
- Identify and resolve data quality issues.
- Perform business analysis using MongoDB aggregation pipelines.
- Generate actionable managerial recommendations.

## 3. Dataset Description

The dataset was generated using Python and contains four interconnected collections.

| Collection | Raw Records | Cleaned Records |
|---|---:|---:|
| Customers | 101 | 100 |
| Products | 50 | 50 |
| Orders | 300 | 300 |
| Order Items | 501 | 500 |
| Total | 952 | 950 |

## 4. Tools and Technologies

- Python
- MongoDB Atlas
- MongoDB Aggregation Framework
- JSON
- GitHub

## 5. Data Modelling

- Customers to Orders: One-to-Many
- Orders to Order Items: One-to-Many
- Products to Order Items: One-to-Many
- Orders to Products: Many-to-Many

## 6. Data Cleaning and Validation

The following data quality issues were addressed:

- Missing values
- Inconsistent city names
- Duplicate customer records
- Incorrect product price data types
- Negative order quantities
- Duplicate order items
- Empty records
- Invalid customer references

The invalid customer reference was retained and flagged to preserve transaction information.

## 7. Business Analysis

Five business analysis queries were performed:

1. Total Order Value and Units Ordered
2. Top 5 Products by Quantity Ordered
3. Customer Distribution by City
4. Order Status Analysis
5. Average Order Value

## 8. Repository Structure

- customers.json: Raw customer dataset
- products.json: Raw product dataset
- orders.json: Raw order dataset
- order_items.json: Raw order item dataset
- generate_data.py: Dataset generation script
- data_cleaning.js: Data cleaning and validation queries
- business_analysis.js: Business analysis queries
- README.md: Project documentation

## 9. Reproducibility

1. Download the repository files.
2. Create a MongoDB database named retail_store_db.
3. Create the four respective collections.
4. Import the JSON datasets.
5. Review and apply the data cleaning queries.
6. Perform data validation.
7. Execute the business analysis aggregation pipelines.

Review duplicate records before deleting them.

## 10. Business Recommendations

- Improve inventory planning for high-demand products.
- Conduct location-specific marketing campaigns.
- Improve order fulfilment performance.
- Introduce cross-selling and product bundling strategies.
- Implement regular data quality checks.

## 11. Limitations

- The dataset is synthetically generated.
- One invalid customer reference remains flagged.
- Negative quantity correction assumes a data entry error.
- Order value includes all order statuses and does not necessarily represent realised revenue.
- The analysis does not include profitability calculations.

## 12. AI Usage Disclosure

ChatGPT was used to assist with synthetic dataset generation, MongoDB query development, debugging, business interpretation and project documentation. The student performed the practical implementation and reviewed the results.

## 13. Conclusion

The project demonstrates how MongoDB can transform retail transactional data into meaningful business insights and support data-driven managerial decision-making.
