# Cloud Deployment Models

## Overview
Deployment models define where cloud infrastructure physically runs and who has access to it. Choosing the right model depends on compliance requirements, budget, performance needs, and organizational strategy.

## The Four Models

### 1. Public Cloud
**Analogy:** Shared skyscraper — multiple companies use the same building.

Infrastructure owned and operated by third-party providers (AWS, Azure, GCP). Resources shared among tenants via virtualization.

**When to use:** Startups, variable workloads, web apps, dev/test, big data, ML training.

**Example — Netflix:** Runs entirely on AWS public cloud using EC2, S3, CloudFront, and DynamoDB to serve 250M+ subscribers globally.

### 2. Private Cloud
**Analogy:** Private mansion — dedicated infrastructure for one organization.

| Solution | Type |
|----------|------|
| VMware vSphere | On-prem private cloud |
| OpenStack | Open-source private cloud |
| AWS Outposts | AWS hardware in your data center |
| Azure Stack | Azure services on-prem |
| Google Anthos | GCP on any infrastructure |

**When to use:** HIPAA/PCI-DSS compliance, data sovereignty laws, classified systems, factory automation.

### 3. Hybrid Cloud
**Analogy:** HQ + Branch Office — sensitive data on-prem, scalable workloads in public cloud.

**Example — Banking:** Core banking transactions stay in the private data center. Mobile app and fraud detection ML run on public cloud. Connected via AWS Direct Connect (10 Gbps dedicated link).

```hcl
# Terraform: Hybrid VPN setup
resource "aws_vpn_gateway" "main" {
  vpc_id = aws_vpc.main.id
}
resource "aws_customer_gateway" "onprem" {
  bgp_asn    = 65000
  ip_address = "203.0.113.1"
  type       = "ipsec.1"
}
```

### 4. Multi-Cloud
**Analogy:** Multiple landlords — use the best service from each provider.

| Provider | Best For |
|----------|----------|
| AWS | General compute, Lambda, S3, broadest catalog |
| Azure | Enterprise identity (Entra ID), M365, .NET |
| GCP | BigQuery, Vertex AI, GKE, data analytics |

**Challenges:** Increased complexity, costly data transfer between clouds, skill gap across platforms.

## Decision Matrix

| Scenario | Model | Reason |
|----------|-------|--------|
| Startup SaaS | Public | Minimize cost, maximize agility |
| Hospital records | Private/Hybrid | HIPAA compliance |
| Bank modernization | Hybrid | Core on-prem + digital on public |
| Avoid vendor lock-in | Multi-Cloud | Best-of-breed, leverage |
| Global e-commerce | Public | Global scale, CDN |

## Next Steps
- [Cloud Providers](../04-cloud-providers/)
- [Networking](../07-networking/)
