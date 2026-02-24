# Data Governance

## Overview
Data governance ensures your data is discoverable, high-quality, secure, and compliant. It encompasses data catalogs, quality management, lineage tracking, privacy, and access control.

## Governance Pillars
| Pillar | Purpose | Tools |
|--------|---------|-------|
| Data Catalog | Discover & search datasets | Glue Catalog, Purview, DataHub |
| Data Quality | Validate & monitor | Great Expectations, Soda, dbt tests |
| Data Lineage | Track data flow | OpenLineage, Marquez, Purview |
| Privacy | PII detection, masking | Macie, DLP API, Presidio |
| Access Control | Fine-grained permissions | Lake Formation, Unity Catalog |
| Classification | Auto-tag sensitive data | Purview, Macie, DLP |

## Compliance Frameworks
| Framework | Scope | Key Requirements |
|-----------|-------|-----------------|
| GDPR | EU personal data | Right to erasure, consent |
| HIPAA | US healthcare | PHI encryption, access logs |
| SOC 2 | Service providers | Security, availability |
| PCI DSS | Payment data | Cardholder data protection |

## Data Quality Dimensions
- Completeness, Accuracy, Consistency, Timeliness, Uniqueness

## Data Mesh
- Domain ownership, data as a product, self-serve platform, federated governance

## Next Steps
- [Data Engineering](../22-data-engineering/)
- [Cloud Security](../09-cloud-security/)
