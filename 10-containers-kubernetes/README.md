# Containers & Kubernetes

## Overview
Containers package applications with their dependencies into lightweight, portable units. Kubernetes orchestrates containers at scale — handling scheduling, scaling, networking, and self-healing.

## Docker
**Analogy:** Standardized shipping containers — put anything in a standard box, works on any ship/truck/train.

### Dockerfile Best Practices
- Multi-stage builds (reduce image size 70%+)
- Run as non-root user
- Pin base image versions
- Add HEALTHCHECK
- Use .dockerignore

```dockerfile
FROM python:3.12-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
FROM python:3.12-slim
COPY --from=builder /usr/local/lib/python3.12 /usr/local/lib/python3.12
COPY . .
RUN adduser --disabled-password appuser
USER appuser
CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]
```

## Kubernetes Architecture
- **Control Plane:** API Server, Scheduler, Controller Manager, etcd
- **Worker Nodes:** kubelet, kube-proxy, container runtime, pods
- **Pod:** Smallest deployable unit (one or more containers)

### Key Resources
| Resource | Purpose |
|----------|---------|
| Deployment | Manages pod replicas, rolling updates |
| Service | Stable network endpoint for pods |
| Ingress | HTTP routing, SSL termination |
| HPA | Auto-scaling based on metrics |
| ConfigMap/Secret | Configuration and sensitive data |
| PersistentVolumeClaim | Storage for stateful workloads |

### Managed Kubernetes
| Provider | Service | Serverless Option |
|----------|---------|------------------|
| AWS | EKS | EKS + Fargate |
| Azure | AKS | AKS + Virtual Nodes |
| GCP | GKE | GKE Autopilot |

## Next Steps
- [Serverless](../11-serverless/)
- [Microservices](../19-microservices/)
