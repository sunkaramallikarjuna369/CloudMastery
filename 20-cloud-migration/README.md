# Cloud Migration

## Overview
Cloud migration is the process of moving applications, data, and infrastructure from on-premises to cloud. The 7 R's framework helps categorize each workload's optimal strategy.

## The 7 R's of Migration
| Strategy | Description | Effort | Savings |
|----------|-------------|--------|---------|
| **Retire** | Turn it off | None | 10-20% |
| **Retain** | Keep on-prem | None | 0% |
| **Rehost** | Lift & Shift (VMs → EC2) | Low | 10-30% |
| **Relocate** | Hypervisor move (VMware → VMC) | Low | 15-25% |
| **Replatform** | Lift & Optimize (MySQL → RDS) | Medium | 30-50% |
| **Repurchase** | Replace with SaaS | Medium | Variable |
| **Refactor** | Re-architect cloud-native | High | 50-80% |

## Migration Phases
1. **Assess:** Discover apps, map dependencies, categorize, calculate TCO
2. **Mobilize:** Build landing zone, CI/CD, IaC, train teams
3. **Migrate & Modernize:** Waves, parallel run, validate, cut over

## Migration Tools
| Category | AWS | Azure | GCP |
|----------|-----|-------|-----|
| Discovery | Migration Hub | Azure Migrate | Migration Center |
| Server | AWS MGN | Azure Migrate | Migrate for Compute |
| Database | DMS | Database Migration | Database Migration |
| Data Transfer | DataSync, Snowball | Data Box | Transfer Service |

## Next Steps
- [Disaster Recovery](../21-disaster-recovery/)
- [Cloud Architecture Patterns](../18-cloud-architecture-patterns/)
