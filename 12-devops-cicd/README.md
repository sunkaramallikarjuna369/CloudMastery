# DevOps & CI/CD

## Overview
DevOps is a culture and set of practices that unifies software development (Dev) and IT operations (Ops). CI/CD pipelines automate the path from code commit to production deployment.

## DevOps Principles (CAMS)
- **Culture:** Break silos, shared ownership, blameless postmortems
- **Automation:** Automate builds, tests, deployments, infrastructure
- **Measurement:** Track DORA metrics (deploy frequency, lead time, failure rate, MTTR)
- **Sharing:** Knowledge sharing, collaborative problem-solving

## CI/CD Pipeline Stages
1. **Commit** — Developer pushes code to Git
2. **Build** — Compile code, build Docker image
3. **Test** — Unit tests, integration tests, coverage
4. **Security Scan** — SAST, SCA, container scanning
5. **Deploy Staging** — Automated deployment to staging
6. **Deploy Production** — Canary/Blue-Green to production

## Deployment Strategies
| Strategy | Risk | Rollback | Cost |
|----------|------|----------|------|
| Rolling Update | Low | Reverse update | Normal |
| Blue-Green | Very Low | Instant switch | 2x during deploy |
| Canary | Lowest | Route back to old | Minimal |
| Feature Flags | Lowest | Toggle off | None |

## CI/CD Tools
| Tool | Best For |
|------|---------|
| GitHub Actions | GitHub repos, most popular |
| GitLab CI | GitLab repos, auto DevOps |
| Jenkins | Legacy, highly customizable |
| ArgoCD | Kubernetes GitOps |
| AWS CodePipeline | AWS-native |

## DORA Metrics (Elite Teams)
- Deploy Frequency: Multiple times per day
- Lead Time: < 15 minutes
- Change Failure Rate: < 5%
- MTTR: < 1 hour

## Next Steps
- [DevSecOps](../13-devsecops/)
- [Infrastructure as Code](../15-infrastructure-as-code/)
