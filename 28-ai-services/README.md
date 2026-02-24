# Cloud AI Services

## Overview
Cloud providers offer AI as a service across a spectrum — from pre-built APIs requiring no ML expertise to fully custom model training on GPU clusters. Generative AI and LLMs have transformed what's possible.

## AI Services Spectrum
| Level | Description | Expertise | Examples |
|-------|-------------|-----------|----------|
| Pre-Built APIs | Call an API, get results | None | Rekognition, Comprehend, Polly |
| Generative AI | Foundation models + RAG | Low-Medium | Bedrock, Azure OpenAI, Vertex AI |
| AutoML | Automated model building | Medium | SageMaker Autopilot, Vertex AutoML |
| Custom ML | Build your own models | High | SageMaker Training, PyTorch |

## Pre-Built APIs by Provider
| Category | AWS | Azure | GCP |
|----------|-----|-------|-----|
| Vision | Rekognition | Computer Vision | Vision AI |
| NLP | Comprehend | Language Service | Natural Language |
| Speech | Transcribe/Polly | Speech Service | Speech-to-Text |
| Translation | Translate | Translator | Translation AI |
| Document | Textract | Form Recognizer | Document AI |
| Search | Kendra | Cognitive Search | Vertex Search |

## Generative AI Platforms
| Platform | Models | Features |
|----------|--------|----------|
| AWS Bedrock | Claude, Llama, Titan | Serverless, knowledge bases, agents |
| Azure OpenAI | GPT-4, DALL-E | Enterprise security, fine-tuning |
| GCP Vertex AI | Gemini, PaLM 2 | Grounding, extensions |

## RAG Pattern
1. Embed documents into vectors
2. Store in vector database (pgvector, OpenSearch, Pinecone)
3. On query, retrieve relevant docs via semantic search
4. Pass context + question to LLM
5. Generate grounded, accurate answer

## Next Steps
- [AI/ML in Cloud](../17-ai-ml-cloud/)
- [Data Science on Cloud](../23-data-science-cloud/)
