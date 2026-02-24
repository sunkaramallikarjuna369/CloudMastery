# Cloud Service Models

## Overview
Cloud service models define how much of the technology stack the provider manages versus what you manage. Understanding these models is fundamental to making the right architectural decisions.

## IaaS — Infrastructure as a Service
**Analogy:** Renting land — you build and manage everything on top.

You get: Virtual Machines, Storage, Networking
You manage: OS, Runtime, Middleware, Application, Data

| Provider | Service |
|----------|---------|
| AWS | EC2, EBS, VPC |
| Azure | Virtual Machines, Managed Disks |
| GCP | Compute Engine, Persistent Disk |

**Best for:** Custom OS configurations, lift-and-shift migrations, high-performance computing, legacy apps.

```bash
# Launch an EC2 instance (IaaS)
aws ec2 run-instances --image-id ami-0c55b159cbfafe1f0 --instance-type m5.xlarge --key-name prod-key
```

## PaaS — Platform as a Service
**Analogy:** Renting a fully-furnished shop — just bring your products (code).

You get: Everything in IaaS + Managed runtime, auto-scaling, deployment pipelines
You manage: Application code and data only

| Provider | Service |
|----------|---------|
| AWS | Elastic Beanstalk, App Runner |
| Azure | App Service, Spring Apps |
| GCP | App Engine, Cloud Run |

**Best for:** Web applications, REST APIs, rapid prototyping.

```bash
# Deploy a Django app to Elastic Beanstalk (PaaS)
eb init my-django-app --platform python-3.11
eb create production --single
```

## SaaS — Software as a Service
**Analogy:** Buying a franchise — everything is done for you.

You manage: Configuration and user access only. No infrastructure at all.

**Examples:** Gmail, Microsoft 365, Salesforce, Slack, GitHub, Jira

**Considerations:** Limited customization, data residency concerns, vendor lock-in.

## FaaS — Function as a Service
**Analogy:** Hiring a freelancer for one task — they show up, execute, and leave.

You write: A single function (event handler)
Provider manages: Everything else

| Provider | Service | Max Duration |
|----------|---------|-------------|
| AWS | Lambda | 15 minutes |
| Azure | Azure Functions | 10 minutes |
| GCP | Cloud Functions | 60 minutes |

```python
# AWS Lambda: Process S3 upload event
def lambda_handler(event, context):
    bucket = event['Records'][0]['s3']['bucket']['name']
    key = event['Records'][0]['s3']['object']['key']
    # Process the uploaded file
    return {'statusCode': 200, 'body': f'Processed {key}'}
```

## Decision Matrix

| Factor | IaaS | PaaS | SaaS | FaaS |
|--------|------|------|------|------|
| Control | Full OS | App-level | Config only | Function only |
| Scaling | Manual/ASG | Automatic | Automatic | Per-request |
| Cost | Per hour | Per instance-hour | Per user/month | Per invocation |
| Maintenance | High | Medium | None | Very Low |
| Best For | Legacy migration | Web apps | Business tools | Event processing |

## Cross-Domain Application
| Role | Recommendation |
|------|---------------|
| **Full Stack** | PaaS (App Service) for web apps, FaaS for background jobs |
| **Data Engineer** | IaaS for Spark clusters, PaaS for managed ETL (Glue) |
| **Data Scientist** | IaaS for GPU training, SaaS for notebooks (SageMaker Studio) |
| **SRE** | Monitor across all models, ensure SLAs per service type |
| **DevSecOps** | Security responsibilities differ by model — critical to understand |

## Next Steps
- [Deployment Models](../03-deployment-models/)
- [Compute Services](../05-compute-services/)
