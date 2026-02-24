# Microservices Architecture

## Overview
Microservices decompose a monolithic application into small, independently deployable services. Each service owns its business domain, data, and technology stack.

## Monolith vs Microservices
| Aspect | Monolith | Microservices |
|--------|----------|---------------|
| Deployment | All together | Independent per service |
| Scaling | Scale everything | Scale per service |
| Database | Shared | Database per service |
| Technology | Single stack | Polyglot |
| Complexity | Low (initially) | High (distributed systems) |

## Communication Patterns
| Pattern | Type | Use Case |
|---------|------|----------|
| REST API | Sync | External APIs, simple CRUD |
| gRPC | Sync | Internal high-performance |
| Event Bus | Async | Domain events, loose coupling |
| Message Queue | Async | Work distribution |
| GraphQL | Sync | Frontend aggregation |

## Domain-Driven Design
- Each service = bounded context (clear domain boundary)
- Services communicate via events, never share databases
- Examples: User Context, Order Context, Payment Context

## Anti-Patterns to Avoid
- Distributed Monolith (all deploy together)
- Shared Database (breaks independence)
- Synchronous Chains (cascading failures)
- Nano-services (too small, too many)

## Next Steps
- [Cloud Architecture Patterns](../18-cloud-architecture-patterns/)
- [Cloud Migration](../20-cloud-migration/)
