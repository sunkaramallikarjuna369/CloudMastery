# DevSecOps

## Overview
DevSecOps integrates security practices into every phase of the DevOps lifecycle. Instead of treating security as a final gate, it becomes a shared responsibility embedded throughout the pipeline.

## Shift Left
Fix vulnerabilities where they're cheapest:
- **Plan:** $1 (threat modeling, security requirements)
- **Code:** $10 (IDE plugins, pre-commit hooks)
- **Build:** $100 (SAST, SCA, container scanning)
- **Test:** $1,000 (DAST, penetration testing)
- **Production:** $10,000+ (incident response, breach)

## Security Scanning Tools
| Type | Purpose | Tools |
|------|---------|-------|
| Secret Scanning | Detect API keys in code | GitLeaks, TruffleHog |
| SAST | Static code analysis | SonarQube, Semgrep, CodeQL |
| SCA | Dependency vulnerabilities | Snyk, Dependabot |
| Container Scan | Docker image vulnerabilities | Trivy, Grype, ECR Scanning |
| IaC Scan | Terraform misconfigurations | Checkov, tfsec |
| DAST | Runtime application testing | OWASP ZAP, Burp Suite |
| Runtime | Production anomaly detection | Falco, GuardDuty |

## OWASP Top 10 Cloud Mitigations
1. Broken Access Control → IAM least privilege, RBAC
2. Cryptographic Failures → KMS, TLS, Secrets Manager
3. Injection → WAF, parameterized queries
4. Insecure Design → Threat modeling
5. Misconfiguration → AWS Config, IaC scanning

## Next Steps
- [Cloud Security](../09-cloud-security/)
- [Monitoring & Observability](../14-monitoring-observability/)
