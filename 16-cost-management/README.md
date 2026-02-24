# Cloud Cost Management

## Overview
Cloud costs can spiral without governance. FinOps (Cloud Financial Operations) is the practice of bringing financial accountability to cloud spending through visibility, optimization, and governance.

## FinOps Framework
1. **Inform:** Tag resources, track costs by team/project/environment
2. **Optimize:** Right-size, use reservations, spot instances, delete waste
3. **Operate:** Set budgets, automate shutdowns, governance policies

## Cost Optimization Strategies
| Strategy | Savings | Example |
|----------|---------|---------|
| Right-sizing | 20-40% | Downsize over-provisioned instances |
| Reserved Instances | 30-60% | 1-year RI for databases |
| Savings Plans | 30-72% | Commit compute spend |
| Spot Instances | 60-90% | Batch jobs, CI/CD runners |
| Storage Tiering | 50-80% | S3 Intelligent-Tiering |
| Delete Waste | 10-30% | Unattached EBS, idle LBs |

## Tagging Strategy
Required tags: Environment, Team, Project, CostCenter, ManagedBy, Owner

## Provider Tools
| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| Dashboard | Cost Explorer | Cost Analysis | Billing Reports |
| Budgets | AWS Budgets | Azure Budgets | Budget Alerts |
| Recommendations | Trusted Advisor | Azure Advisor | Recommender |

## Next Steps
- [Cloud Architecture Patterns](../18-cloud-architecture-patterns/)
- [SRE Practices](../24-sre-practices/)
