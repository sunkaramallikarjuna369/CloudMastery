# Cloud Compute Services

## Overview
Compute is the processing power that runs your applications. Cloud providers offer a spectrum from bare metal to serverless functions, each with different trade-offs between control and management overhead.

## Compute Spectrum
**Bare Metal → VMs → Containers → Serverless Containers → Functions (FaaS)**

Moving right = less infrastructure to manage, faster deployment, but less control.

## Virtual Machines

### Instance Families (AWS EC2)
| Family | Optimized For | Use Case | Example |
|--------|--------------|----------|---------|
| t3/t4g | General (burstable) | Dev/test, small web | t3.micro: $7/mo |
| m5/m6i | General purpose | App servers, DBs | m6i.xlarge: $140/mo |
| c5/c6i | Compute | Batch, ML inference | 8 vCPU, 16 GB |
| r5/r6i | Memory | In-memory DBs, cache | 4 vCPU, 32 GB |
| p4/p5 | GPU | ML training, rendering | 8x H100 GPUs |
| i3/i4i | Storage | Data warehouse, ES | NVMe SSDs |

### Purchasing Options
- **On-Demand:** Full price, no commitment
- **Reserved (1-3 yr):** Up to 72% discount
- **Spot Instances:** Up to 90% discount, can be interrupted
- **Savings Plans:** $/hour commitment, flexible across families

## Auto Scaling
```bash
aws autoscaling create-auto-scaling-group \
  --auto-scaling-group-name prod-asg \
  --min-size 2 --max-size 20 --desired-capacity 4
```

## Container Compute
| Service | Best For |
|---------|---------|
| ECS + Fargate | Simple container workloads, AWS-native |
| EKS / GKE / AKS | Complex K8s, multi-cloud portability |
| Cloud Run | Stateless containers, scale-to-zero |
| App Runner | Simplest container deploy |

## Serverless (Lambda)
```python
def lambda_handler(event, context):
    user_id = event['pathParameters']['id']
    result = table.get_item(Key={'userId': user_id})
    return {'statusCode': 200, 'body': json.dumps(result['Item'])}
```

**Pricing example:** 10M requests/month @ 200ms = ~$18/month vs ~$150/month on EC2.

## Decision Matrix
| Workload | Recommended | Why |
|----------|------------|-----|
| Legacy migration | EC2 | Full OS control |
| Microservices | EKS/GKE | Scaling, portability |
| Simple API | Lambda | Zero management |
| ML training | EC2 p5 GPU | GPU power |
| Batch processing | Spot Instances | 90% savings |

## Next Steps
- [Storage Services](../06-storage-services/)
- [Containers & Kubernetes](../10-containers-kubernetes/)
