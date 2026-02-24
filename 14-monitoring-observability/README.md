# Monitoring & Observability

## Overview
Observability lets you understand what's happening inside your systems by examining outputs (metrics, logs, traces). Monitoring is the practice of collecting data and alerting on anomalies.

## Three Pillars of Observability
| Pillar | Answers | Tools |
|--------|---------|-------|
| **Metrics** | WHAT is happening? | Prometheus, CloudWatch, Grafana |
| **Logs** | WHY did it happen? | ELK Stack, Loki, CloudWatch Logs |
| **Traces** | WHERE is the bottleneck? | Jaeger, X-Ray, Tempo |

## Golden Signals (Google SRE)
- **Latency:** P50, P95, P99 response time
- **Traffic:** Requests per second
- **Errors:** 5xx rate, error percentage
- **Saturation:** CPU, memory, disk utilization

## Alerting Best Practices
- Alert on symptoms (high error rate), not causes (high CPU)
- P1 (Critical): Page immediately, < 15 min response
- P2 (Major): Page during hours, < 1 hour
- P3/P4: Tickets or dashboards only
- Avoid alert fatigue — fewer, actionable alerts

## Provider Comparison
| Concept | AWS | Azure | GCP | OSS |
|---------|-----|-------|-----|-----|
| Metrics | CloudWatch | Monitor | Cloud Monitoring | Prometheus |
| Logs | CW Logs | Log Analytics | Cloud Logging | ELK/Loki |
| Traces | X-Ray | App Insights | Cloud Trace | Jaeger/Tempo |
| Dashboards | CW Dashboards | Monitor | Cloud Dashboards | Grafana |

## Next Steps
- [SRE Practices](../24-sre-practices/)
- [Post-Deployment Monitoring](../26-post-deployment-monitoring/)
