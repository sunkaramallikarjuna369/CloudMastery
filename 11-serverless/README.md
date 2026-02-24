# Serverless Architecture

## Overview
Serverless computing lets you build and run applications without managing servers. The cloud provider automatically provisions, scales, and manages the infrastructure. You pay only for what you use — zero idle cost.

## Analogy
**Uber vs Owning a Car:** Owning a server means paying even when idle. Serverless means you pay only when code executes.

## Serverless Building Blocks
| Block | AWS | Azure | GCP |
|-------|-----|-------|-----|
| Compute | Lambda | Azure Functions | Cloud Functions |
| API | API Gateway | API Management | Apigee |
| Database | DynamoDB | Cosmos DB | Firestore |
| Messaging | SQS/SNS/EventBridge | Service Bus | Pub/Sub |
| Storage | S3 | Blob Storage | Cloud Storage |
| Orchestration | Step Functions | Durable Functions | Workflows |

## Lambda Event Sources
- API Gateway (HTTP), S3 (file upload), SQS (queue message)
- DynamoDB Streams (data change), EventBridge (schedule/event)
- Kinesis (stream), CloudWatch Logs (log pattern)

## Cold Start Mitigation
- Provisioned Concurrency (pre-warm instances)
- SnapStart (Java)
- Smaller deployment packages
- ARM/Graviton architecture (20% cheaper)

## When to Use Serverless
- **Best for:** Event-driven workloads, REST APIs, scheduled tasks, file processing
- **Not ideal for:** Long-running processes (>15 min), stateful applications, real-time WebSocket

## Cost Comparison
Traditional (2x EC2): ~$500/month always running
Serverless (Lambda): ~$18/month for equivalent traffic

## Next Steps
- [DevOps & CI/CD](../12-devops-cicd/)
- [Cloud Architecture Patterns](../18-cloud-architecture-patterns/)
