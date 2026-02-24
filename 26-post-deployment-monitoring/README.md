# Post-Deployment Monitoring

## Overview
Post-deployment monitoring ensures your application works correctly after every release. It combines health checks, canary analysis, APM, RUM, and synthetic monitoring for complete visibility.

## Post-Deploy Verification Pipeline
1. **Deploy** → Push to production
2. **Health Check** → Liveness + readiness probes
3. **Smoke Tests** → Critical path verification
4. **Canary Analysis** → Progressive traffic shifting (5% → 25% → 100%)
5. **Monitor** → Metrics, logs, traces
6. **Validate** → SLO compliance check

## Auto-Rollback Triggers
- Error rate > 1%
- P99 latency > 500ms
- Health check fails 3 times
- Memory > 85%, CPU > 90%

## Monitoring Types
| Type | What | Tools |
|------|------|-------|
| APM | Backend traces, errors | Datadog, New Relic, X-Ray |
| RUM | Frontend performance | Datadog RUM, Sentry |
| Synthetic | Automated browser tests | Checkly, Pingdom |
| Logs | Centralized logging | ELK, CloudWatch, Loki |
| Errors | Exception tracking | Sentry, Bugsnag |

## Post-Deploy Checklist
- **5 min:** Health checks pass, no 5xx
- **30 min:** Error rate stable, resources normal
- **24 hours:** SLOs met, baseline established
- **1 week:** No leaks, no degradation

## Next Steps
- [Monitoring & Observability](../14-monitoring-observability/)
- [SRE Practices](../24-sre-practices/)
