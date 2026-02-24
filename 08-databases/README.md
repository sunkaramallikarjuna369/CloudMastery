# Cloud Databases

## Overview
Cloud databases are managed services that handle provisioning, patching, backups, and scaling. Choose based on data structure and access patterns.

## Database Types

### Relational (SQL)
- **Use when:** ACID transactions, complex JOINs, structured data
- **Services:** RDS, Aurora (AWS) | Azure SQL (Azure) | Cloud SQL, Spanner (GCP)
- **Example:** E-commerce orders, banking, healthcare records

### NoSQL (Key-Value / Document)
- **Use when:** Flexible schema, millisecond latency, massive scale
- **Services:** DynamoDB (AWS) | Cosmos DB (Azure) | Firestore (GCP)
- **Example:** User sessions, IoT data, gaming leaderboards

### Data Warehouse (OLAP)
- **Use when:** Analytical queries over petabytes of historical data
- **Services:** Redshift (AWS) | Synapse (Azure) | BigQuery (GCP)
- **Example:** Business intelligence, sales analytics, customer segmentation

### In-Memory Cache
- **Use when:** Sub-millisecond reads for hot data
- **Services:** ElastiCache Redis (AWS) | Azure Cache for Redis
- **Example:** Session store, API response caching, leaderboards

### Graph Database
- **Use when:** Relationship-heavy queries
- **Services:** Neptune (AWS) | Cosmos DB Gremlin (Azure)
- **Example:** Social networks, fraud detection, recommendation engines

## Selection Guide
| Scenario | Best Choice | Why |
|----------|------------|-----|
| E-commerce orders | Aurora | ACID, complex queries |
| User sessions | DynamoDB | ms latency, auto-scale |
| Analytics dashboard | BigQuery/Redshift | Columnar, petabyte |
| Real-time caching | ElastiCache | Sub-ms latency |
| Social graph | Neptune | Relationship traversal |

## Next Steps
- [Cloud Security](../09-cloud-security/)
- [Data Engineering](../22-data-engineering/)
