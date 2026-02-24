# Disaster Recovery & Business Continuity

## Overview
Disaster recovery (DR) ensures your systems can recover from catastrophic failures — region outages, data corruption, or security breaches. Business continuity keeps operations running during disruption.

## Key Metrics
- **RPO (Recovery Point Objective):** Maximum acceptable data loss (time)
- **RTO (Recovery Time Objective):** Maximum acceptable downtime (time)

## DR Strategies
| Strategy | RTO | RPO | Cost | Description |
|----------|-----|-----|------|-------------|
| Backup & Restore | Hours | Hours | $ | Backups to S3/Glacier, restore on demand |
| Pilot Light | 10-30 min | Minutes | $$ | Core infra running, scale up on failover |
| Warm Standby | Minutes | Seconds | $$$ | Scaled-down prod in DR region |
| Active/Active | Near-zero | Near-zero | $$$$ | Full prod in 2+ regions |

## Implementation
- Multi-AZ for HA (same region), Multi-Region for DR
- Route 53 health checks for automated failover
- Cross-region database replication
- S3 cross-region replication
- IaC (Terraform) for rapid recreation

## Chaos Engineering
- AWS FIS (Fault Injection Simulator)
- Netflix Chaos Monkey
- Gremlin, LitmusChaos
- Quarterly DR drills

## Next Steps
- [SRE Practices](../24-sre-practices/)
- [Cloud Architecture Patterns](../18-cloud-architecture-patterns/)
