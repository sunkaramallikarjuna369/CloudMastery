# Full Stack Cloud Development

## Overview
Full stack cloud development means building and deploying complete applications — frontend, backend, database, auth, and infrastructure — using cloud-native services.

## Architecture Layers
| Layer | Serverless | Containers | Traditional |
|-------|-----------|------------|-------------|
| Frontend | Next.js/Vercel | React/S3+CF | EC2+Nginx |
| API | API Gateway+Lambda | ALB+ECS Fargate | ALB+EC2 |
| Backend | Lambda | FastAPI/ECS | Spring/EC2 |
| Database | DynamoDB/Aurora SL | RDS PostgreSQL | RDS/Self-managed |
| Auth | Cognito/Firebase | Cognito/Auth0 | Keycloak |
| Cost | $0-50/mo | $100-500/mo | $500-2000/mo |

## Frontend Deployment
| Platform | Best For |
|----------|---------|
| Vercel | Next.js, edge functions |
| Amplify | AWS-native full stack |
| Netlify | JAMstack |
| S3+CloudFront | Custom, cheapest |

## Best Practices
- Separate frontend and backend deployment
- Use CDN for all static assets
- Use managed auth (never build your own)
- Presigned URLs for file uploads
- IaC for reproducible environments

## Next Steps
- [Serverless](../11-serverless/)
- [Containers & Kubernetes](../10-containers-kubernetes/)
