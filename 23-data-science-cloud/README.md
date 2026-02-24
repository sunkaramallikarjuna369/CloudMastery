# Data Science on Cloud

## Overview
Cloud platforms provide managed ML services that handle infrastructure, training, deployment, and monitoring — letting data scientists focus on models, not servers.

## End-to-End ML Workflow
1. **Data:** Collect, clean, explore (S3/BigQuery)
2. **Features:** Engineer and store (Feature Store)
3. **Train:** Experiment, hyperparameter tune (SageMaker/Vertex)
4. **Evaluate:** Metrics, bias detection (MLflow/Clarify)
5. **Deploy:** Real-time endpoint or batch (Model Registry)
6. **Monitor:** Drift detection, performance tracking

## ML Platforms
| Platform | Provider | Key Features |
|----------|----------|-------------|
| SageMaker | AWS | Studio, Pipelines, Feature Store, Autopilot |
| Vertex AI | GCP | Workbench, AutoML, Feature Store |
| Azure ML | Azure | Studio, Designer, AutoML |

## Feature Stores
- AWS: SageMaker Feature Store
- GCP: Vertex AI Feature Store
- Open Source: Feast, Hopsworks, Tecton

## AutoML Services
- SageMaker Autopilot, Vertex AutoML, Azure AutoML, H2O

## Responsible AI
- Bias detection (SageMaker Clarify)
- Model explainability (SHAP, Vertex Explainable AI)
- Fairness and transparency audits

## Next Steps
- [AI/ML in Cloud](../17-ai-ml-cloud/)
- [Data Engineering](../22-data-engineering/)
