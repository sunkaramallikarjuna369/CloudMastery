# Site Reliability Engineering (SRE)

## Overview
SRE is Google's approach to operations — applying software engineering to infrastructure and operations problems. It's a concrete implementation of DevOps with specific practices.

## SLIs, SLOs, SLAs & Error Budgets
- **SLI:** What you measure (latency P99, availability %)
- **SLO:** Internal target (99.9% availability)
- **SLA:** External contract with penalties (99.9% or refund)
- **Error Budget:** 100% - SLO = acceptable unreliability

## Availability Table
| Level | Monthly Downtime | Use Case |
|-------|-----------------|----------|
| 99% | 7.3 hours | Internal tools |
| 99.9% | 43 minutes | Business apps |
| 99.99% | 4.3 minutes | Financial |
| 99.999% | 26 seconds | Emergency |

## Toil Reduction
- Manual, repetitive, automatable work
- Target: <50% time on toil
- Automate: cert rotation, scaling, deployments, access requests

## Incident Management
1. Detect (automated alerts)
2. Respond (on-call acknowledges)
3. Mitigate (rollback/scale/failover)
4. Resolve (permanent fix)
5. Learn (blameless postmortem)

## SRE Tools
| Practice | Tools |
|----------|-------|
| Monitoring | Prometheus, Grafana, Datadog |
| Incidents | PagerDuty, OpsGenie |
| Chaos | AWS FIS, Gremlin |
| Deployments | ArgoCD, Flux |

## Next Steps
- [DevOps & CI/CD](../12-devops-cicd/)
- [Monitoring & Observability](../14-monitoring-observability/)
