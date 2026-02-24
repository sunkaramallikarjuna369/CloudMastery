# Cloud Foundations

## Overview
Cloud computing is the on-demand delivery of compute power, database, storage, applications, and other IT resources via the internet with pay-as-you-go pricing. This module covers the fundamental concepts every cloud practitioner must understand.

## Topics Covered

### 1. What is Cloud Computing?
Cloud computing eliminates the need to buy and manage physical hardware. Instead of building your own data center, you rent resources from providers like AWS, Azure, or GCP.

**Five Essential Characteristics (NIST Definition):**
- **On-Demand Self-Service** — Provision resources without human interaction
- **Broad Network Access** — Accessible via standard mechanisms from anywhere
- **Resource Pooling** — Multi-tenant model serving multiple consumers
- **Rapid Elasticity** — Scale up/down automatically with demand
- **Measured Service** — Pay only for what you consume

### 2. Evolution of Computing
| Era | Period | Key Innovation |
|-----|--------|---------------|
| Mainframes | 1960s–1980s | Centralized computing |
| Client-Server | 1990s | Distributed computing |
| Virtualization | 2000s | Better hardware utilization (VMware, Hyper-V) |
| Cloud Computing | 2006–2015 | Pay-as-you-go, global scale (AWS, Azure, GCP) |
| Cloud-Native | 2016–Present | Containers, Kubernetes, Serverless, AI |

### 3. On-Premises vs. Cloud
**On-Premises:** You manage everything — physical facility, servers, networking, OS, runtime, application, and data.

**Cloud (IaaS):** Provider manages physical facility, servers, storage, and networking. You manage OS, runtime, application, and data.

### 4. Core Terminology
| Term | Definition | Example |
|------|-----------|---------|
| **Region** | Geographic area with multiple data centers | us-east-1 (N. Virginia) |
| **Availability Zone** | Isolated data center within a Region | us-east-1a |
| **Edge Location** | CDN endpoint caching content near users | 450+ CloudFront locations |
| **Instance (VM)** | Virtual computer rented by the hour/second | EC2 t3.micro |
| **VPC** | Private, isolated network in the cloud | 10.0.0.0/16 CIDR block |
| **Bucket** | Object storage container | S3 bucket with 10 TB of videos |
| **Elasticity** | Auto-scale based on demand | 2 instances at night, 50 during peak |
| **SLA** | Guaranteed uptime percentage | 99.99% = ~52 min downtime/year |

### 5. CapEx vs. OpEx
- **CapEx (On-Premises):** $150K upfront + $5K/month hosting + sysadmin salaries
- **OpEx (Cloud):** Pay-per-use. A startup can run on $50–$200/month and scale as revenue grows

### 6. Shared Responsibility Model
- **Customer:** Security **IN** the cloud (data, applications, IAM, encryption, OS patching)
- **Provider:** Security **OF** the cloud (hardware, global infrastructure, hypervisors, facility)

### 7. Well-Architected Framework (6 Pillars)
1. **Operational Excellence** — Automate deployments, monitor with alarms
2. **Security** — MFA, encryption, least privilege IAM
3. **Reliability** — Multi-AZ, auto-scaling, backups
4. **Performance Efficiency** — Right instance types, caching, CDN
5. **Cost Optimization** — Spot/Reserved instances, right-sizing
6. **Sustainability** — Minimize waste, use serverless

## Hands-On Example
```bash
# Launch your first EC2 instance
aws ec2 run-instances \
  --image-id ami-0c55b159cbfafe1f0 \
  --instance-type t3.micro \
  --key-name my-key-pair \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=MyFirstInstance}]'
```

## Cross-Domain Relevance
| Role | How Cloud Foundations Apply |
|------|---------------------------|
| **Full Stack Developer** | Deploy frontend/backend on cloud VMs or serverless |
| **Data Engineer** | Use cloud storage (S3) and compute for ETL pipelines |
| **Data Scientist** | Leverage GPU instances for model training |
| **SRE** | Ensure reliability using multi-AZ deployments |
| **DevOps** | Automate infrastructure provisioning via IaC |

## Next Steps
- [Service Models (IaaS, PaaS, SaaS)](../02-service-models/)
- [Deployment Models](../03-deployment-models/)
- [Cloud Providers](../04-cloud-providers/)
