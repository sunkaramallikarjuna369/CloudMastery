# Cloud Security

## Overview
Cloud security is a shared responsibility. You protect your data, applications, and access configurations while the provider secures the underlying infrastructure.

## Five Security Pillars
1. **Identity & Access Management (IAM)** — Who can do what
2. **Data Protection** — Encryption at rest and in transit
3. **Network Security** — Firewalls, WAF, DDoS protection
4. **Threat Detection** — Log analysis, anomaly detection
5. **Compliance & Audit** — Prove security posture

## IAM Best Practices
- Never use root account for daily operations
- Enable MFA on all human accounts
- Use IAM Roles (not access keys) for services
- Apply least privilege — minimum necessary permissions
- Review permissions quarterly

```json
{
  "Effect": "Allow",
  "Action": ["s3:GetObject", "s3:PutObject"],
  "Resource": "arn:aws:s3:::my-bucket/uploads/*"
}
```

## Encryption
- **At Rest:** AES-256 via KMS for S3, EBS, RDS
- **In Transit:** TLS 1.3 for all connections
- **Secrets:** AWS Secrets Manager / Azure Key Vault / GCP Secret Manager

## Zero Trust Model
"Never trust, always verify" — authenticate every request regardless of source.
1. Verify Explicitly (identity, device, location)
2. Least Privilege Access (JIT, JEA, RBAC)
3. Assume Breach (micro-segmentation, encryption, analytics)

## Provider Comparison
| Concept | AWS | Azure | GCP |
|---------|-----|-------|-----|
| IAM | IAM | Entra ID | Cloud IAM |
| Secrets | Secrets Manager | Key Vault | Secret Manager |
| Threat Detection | GuardDuty | Defender | Security Cmd Center |
| Web Firewall | WAF | Azure Firewall | Cloud Armor |
| Audit | CloudTrail | Activity Log | Audit Logs |

## Next Steps
- [DevSecOps](../13-devsecops/)
- [Networking](../07-networking/)
