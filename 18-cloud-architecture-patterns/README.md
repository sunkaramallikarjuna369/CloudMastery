# Cloud Architecture Patterns

## Overview
Architecture patterns are proven solutions to recurring design problems. They provide blueprints for building reliable, scalable, and maintainable cloud systems.

## Key Patterns

### Event-Driven Architecture
- Producers emit events, consumers react asynchronously
- Loose coupling, independent scaling, resilient
- Tools: EventBridge, SNS/SQS, Kafka, Pub/Sub

### CQRS (Command Query Responsibility Segregation)
- Separate read and write data models
- Optimize reads independently from writes
- Example: DynamoDB (writes) + OpenSearch (reads)

### Saga Pattern
- Manage distributed transactions across microservices
- Each step has a compensating (rollback) action
- Orchestration (Step Functions) vs Choreography (events)

### Circuit Breaker
- Stop calling failing downstream services
- Fail fast, return fallback response
- Auto-retry after cooldown period

### Strangler Fig
- Gradually migrate monolith to microservices
- Route traffic feature-by-feature to new services
- Zero-downtime migration

### Sidecar / Service Mesh
- Proxy handles cross-cutting concerns (mTLS, retries, tracing)
- Tools: Istio, Linkerd, AWS App Mesh

## Well-Architected Framework
1. Operational Excellence
2. Security
3. Reliability
4. Performance Efficiency
5. Cost Optimization
6. Sustainability

## Next Steps
- [Microservices](../19-microservices/)
- [Cloud Migration](../20-cloud-migration/)
