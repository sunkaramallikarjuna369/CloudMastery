# Infrastructure as Code

## Overview
Infrastructure as Code (IaC) manages cloud resources through code files rather than manual console clicks. This enables version control, code review, automated testing, and reproducible deployments.

## IaC Tools
| Tool | Language | Multi-Cloud | Best For |
|------|----------|-------------|---------|
| Terraform | HCL | Yes | Most popular, multi-cloud |
| CloudFormation | YAML/JSON | AWS only | AWS-native |
| Pulumi | Python/TS/Go | Yes | Developers preferring real code |
| CDK | Python/TS | AWS only | AWS devs who dislike YAML |
| Bicep | Bicep DSL | Azure only | Azure-native |
| Ansible | YAML | Yes | Configuration management |

## Terraform Workflow
```bash
terraform init    # Initialize providers
terraform plan    # Preview changes (dry run)
terraform apply   # Apply changes
terraform destroy # Tear down infrastructure
```

## Best Practices
- **Remote state:** S3 + DynamoDB lock (never local in prod)
- **Modules:** Reusable VPC, EKS, RDS components
- **Plan before apply:** Always review changes
- **Security scanning:** Checkov/tfsec in CI/CD
- **No manual changes:** Causes state drift
- **Tagging:** Tag all resources for cost tracking

## Next Steps
- [DevOps & CI/CD](../12-devops-cicd/)
- [Cost Management](../16-cost-management/)
