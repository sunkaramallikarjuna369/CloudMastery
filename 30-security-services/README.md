# Cloud Security Services

## Overview
Cloud security requires a defense-in-depth approach with multiple layers — edge protection, network security, identity management, application security, data encryption, and continuous detection & response.

## Defense in Depth Layers
1. **Edge/Perimeter:** WAF, DDoS protection, CDN
2. **Network:** VPC, security groups, NACLs, PrivateLink
3. **Identity:** IAM, SSO, MFA, least privilege
4. **Application:** Secrets Manager, runtime protection, scanning
5. **Data:** KMS encryption, PII detection, backups
6. **Detection:** GuardDuty, Security Hub, SIEM, CloudTrail

## Security Services by Provider
| Category | AWS | Azure | GCP |
|----------|-----|-------|-----|
| Identity | IAM, SSO | Entra ID, PIM | Cloud IAM |
| Network | VPC, WAF | VNet, NSG | VPC, Cloud Armor |
| DDoS | Shield | DDoS Protection | Cloud Armor |
| Encryption | KMS, CloudHSM | Key Vault | Cloud KMS |
| Secrets | Secrets Manager | Key Vault Secrets | Secret Manager |
| Threat Detection | GuardDuty | Defender for Cloud | SCC |
| CSPM | Security Hub | Defender CSPM | SCC Premium |
| SIEM | Security Lake | Sentinel | Chronicle |
| Audit | CloudTrail | Activity Log | Audit Logs |
| Data Security | Macie | Purview DLP | DLP API |

## Zero Trust Principles
- Verify explicitly (mTLS, JWT, IAM)
- Least privilege access
- Assume breach (segment, encrypt, monitor)
- Micro-segmentation (service mesh)

## Day-1 Security Checklist
- Enable CloudTrail in all regions
- Enable GuardDuty for threat detection
- Enable Security Hub with CIS benchmark
- MFA on all human accounts
- SSO for all human access
- Encrypt everything with KMS
- Use Secrets Manager

## Next Steps
- [Cloud Security](../09-cloud-security/)
- [DevSecOps](../13-devsecops/)
