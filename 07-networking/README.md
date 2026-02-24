# Cloud Networking

## Overview
Cloud networking defines how your resources communicate with each other and the internet. It includes VPCs, subnets, firewalls, load balancers, CDN, and DNS.

## VPC (Virtual Private Cloud)
**Analogy:** A gated community — you control which buildings face the public street and which are locked behind gates.

- **Public Subnet:** Accessible from internet (web servers, load balancers)
- **Private Subnet:** No direct internet access (databases, app servers)
- **NAT Gateway:** Allows private subnet resources to access internet (outbound only)
- **Internet Gateway:** Entry/exit point for VPC internet traffic

## Security Groups vs NACLs
| Feature | Security Groups | NACLs |
|---------|----------------|-------|
| Level | Instance | Subnet |
| Stateful | Yes | No |
| Rules | Allow only | Allow + Deny |
| Default | Deny all inbound | Allow all |

## Load Balancers
| Type | Layer | Use Case |
|------|-------|----------|
| ALB | Layer 7 (HTTP) | Web apps, path routing |
| NLB | Layer 4 (TCP) | High throughput, gaming |
| GLB | Layer 3 | Firewall appliances |

## CDN & DNS
- **CloudFront:** 450+ edge locations, caches content near users (200ms → 20ms)
- **Route 53:** DNS with routing policies (weighted, latency, failover, geolocation)

## Provider Comparison
| Concept | AWS | Azure | GCP |
|---------|-----|-------|-----|
| Network | VPC | VNet | VPC Network |
| Firewall | Security Groups | NSG | Firewall Rules |
| CDN | CloudFront | Front Door | Cloud CDN |
| DNS | Route 53 | Azure DNS | Cloud DNS |
| Dedicated Link | Direct Connect | ExpressRoute | Interconnect |

## Next Steps
- [Databases](../08-databases/)
- [Cloud Security](../09-cloud-security/)
