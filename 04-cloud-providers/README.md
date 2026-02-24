# The Big 3 Cloud Providers

## Overview
AWS, Azure, and GCP dominate the cloud market with ~67% combined share. Understanding each provider's strengths helps you make informed architectural decisions.

## AWS — Amazon Web Services (~32% market share)
**The Superstore** — If a cloud service exists, AWS has a version of it.

- **Pioneer since 2006**, 200+ services, 33 regions, 450+ edge locations
- **Best for:** Startups (free tier), serverless (Lambda), global apps, broadest catalog
- **Key services:** EC2, S3, Lambda, DynamoDB, Aurora, SageMaker, CloudFront
- **Users:** Netflix, Airbnb, NASA, Slack, Epic Games

## Azure — Microsoft Azure (~23% market share)
**The Enterprise Partner** — Seamless integration with Microsoft ecosystem.

- **Fastest growing**, deep Active Directory/M365 integration
- **Best for:** Enterprise IT, .NET developers, hybrid cloud (Azure Arc), AI (Azure OpenAI)
- **Key services:** VMs, App Service, Cosmos DB, Entra ID, Azure OpenAI, Synapse
- **Users:** Walmart, Boeing, FedEx, LinkedIn, Adobe

## GCP — Google Cloud Platform (~12% market share)
**The AI & Data Specialist** — Built by the company running Google Search and YouTube.

- **Created Kubernetes**, best data analytics, custom TPU hardware for AI
- **Best for:** Data engineering (BigQuery), Kubernetes (GKE), AI/ML (Vertex AI)
- **Key services:** Compute Engine, Cloud Run, BigQuery, Spanner, Vertex AI, GKE
- **Users:** Spotify, PayPal, Twitter/X, Target, HSBC

## Service Mapping

| Category | AWS | Azure | GCP |
|----------|-----|-------|-----|
| VMs | EC2 | Virtual Machines | Compute Engine |
| Serverless | Lambda | Azure Functions | Cloud Functions |
| Containers | ECS/EKS/Fargate | AKS/Container Apps | GKE/Cloud Run |
| Object Storage | S3 | Blob Storage | Cloud Storage |
| SQL DB | RDS/Aurora | Azure SQL | Cloud SQL/Spanner |
| NoSQL | DynamoDB | Cosmos DB | Firestore/Bigtable |
| Data Warehouse | Redshift | Synapse | BigQuery |
| AI Platform | SageMaker/Bedrock | Azure OpenAI/ML | Vertex AI |
| Monitoring | CloudWatch | Azure Monitor | Cloud Monitoring |
| IaC | CloudFormation | ARM/Bicep | Deployment Manager |

## Next Steps
- [Compute Services](../05-compute-services/)
- [Storage Services](../06-storage-services/)
