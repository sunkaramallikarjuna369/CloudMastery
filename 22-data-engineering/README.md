# Data Engineering on Cloud

## Overview
Data engineering builds the infrastructure and pipelines that move, transform, and serve data. Cloud platforms provide managed services for every stage of the data lifecycle.

## Modern Data Architecture
1. **Sources:** Databases, APIs, logs, IoT, clickstream
2. **Ingestion:** Batch (Glue), Stream (Kinesis), CDC (DMS/Debezium)
3. **Data Lake:** S3 with Medallion (Bronze → Silver → Gold)
4. **Processing:** Spark, dbt, Flink, Airflow
5. **Serving:** Redshift, Athena, QuickSight, ML models

## ETL vs ELT
- **ETL:** Transform before loading (traditional)
- **ELT:** Load raw, transform with warehouse compute (modern, cheaper)
- **dbt:** SQL-based transformation with version control and testing

## Open Table Formats
| Format | Features | Best For |
|--------|----------|---------|
| Apache Iceberg | ACID, time travel | AWS-preferred |
| Delta Lake | ACID, versioning | Databricks |
| Apache Hudi | Upserts, CDC | Change data capture |

## Provider Tools
| Category | AWS | Azure | GCP |
|----------|-----|-------|-----|
| ETL | Glue | Data Factory | Dataflow |
| Streaming | Kinesis, MSK | Event Hubs | Pub/Sub |
| SQL on Lake | Athena | Synapse SQL | BigQuery |
| Orchestration | MWAA (Airflow) | Data Factory | Composer |

## Next Steps
- [Data Science on Cloud](../23-data-science-cloud/)
- [Data Governance](../27-data-governance/)
