# Internet of Things (IoT) on Cloud

## Overview
IoT connects physical devices to the cloud for monitoring, analytics, and automated actions. Cloud platforms provide managed services for device management, data ingestion, edge computing, and analytics at scale.

## IoT Architecture
1. **Devices/Sensors:** Collect data (temperature, GPS, cameras, meters)
2. **Edge Gateway:** Local processing, protocol translation, store & forward
3. **IoT Platform:** Device registry, MQTT broker, rules engine, digital twins
4. **Analytics:** Time-series DB, stream processing, ML, dashboards
5. **Actions:** Send commands, trigger Lambda, update twins, notify users

## Communication Protocols
| Protocol | Use Case | Bandwidth | Latency |
|----------|----------|-----------|---------|
| MQTT | Pub/sub messaging (most common) | Low | Low |
| HTTPS | REST APIs | High | Medium |
| CoAP | Constrained devices | Very Low | Low |
| LoRaWAN | Long range, low power | Very Low | High |

## IoT Services by Provider
| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| Platform | IoT Core | IoT Hub | Cloud IoT Core |
| Edge | Greengrass | IoT Edge | Edge TPU |
| Digital Twin | IoT Shadow | Digital Twins | Device State |
| Analytics | IoT Analytics | Stream Analytics | Pub/Sub+Dataflow |
| Time-Series | Timestream | Time Series Insights | Bigtable |

## Edge Computing
- Process locally for latency, bandwidth, reliability, privacy
- AWS Greengrass, Azure IoT Edge, K3s, NVIDIA Jetson

## Use Cases
- Smart Manufacturing (predictive maintenance)
- Connected Vehicles (fleet tracking)
- Smart Buildings (HVAC optimization)
- Agriculture (precision irrigation)

## Next Steps
- [Networking](../07-networking/)
- [Monitoring & Observability](../14-monitoring-observability/)
