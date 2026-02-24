# Cloud Storage Services

## Overview
Cloud storage eliminates the need to buy and manage physical disks. Choose between Object, Block, File, and Archive storage based on access patterns, performance needs, and cost.

## Storage Types

### Object Storage (S3 / Blob / Cloud Storage)
- **Analogy:** Infinite warehouse — store 1 file or 1 billion files
- **Access:** HTTP API (PUT/GET)
- **Durability:** 99.999999999% (11 nines)
- **Best for:** Data lakes, backups, media, static websites, logs

### Block Storage (EBS / Managed Disks / Persistent Disk)
- **Analogy:** External hard drive plugged into your VM
- **Access:** Mounted as filesystem, low latency (~1ms)
- **Best for:** Databases, boot volumes, high-IOPS applications

### File Storage (EFS / Azure Files / Filestore)
- **Analogy:** Shared network drive (NFS/SMB)
- **Access:** Mounted by multiple VMs simultaneously
- **Best for:** CMS, shared config, ML training data

### Archive Storage (Glacier / Archive / Coldline)
- **Analogy:** Deep vault — cheap storage, slow retrieval
- **Cost:** As low as $0.001/GB/month
- **Best for:** Compliance archives, regulatory data (7-10 year retention)

## S3 Storage Classes
| Class | Cost/GB/mo | Retrieval | Use Case |
|-------|-----------|-----------|----------|
| Standard | $0.023 | Instant | Frequently accessed |
| Intelligent-Tiering | $0.023 | Auto-tiers | Unknown patterns |
| Standard-IA | $0.0125 | Instant + fee | Infrequent (30+ days) |
| Glacier Instant | $0.004 | Instant | Archive, instant access |
| Glacier Flexible | $0.0036 | 1 min–12 hrs | Archive |
| Glacier Deep Archive | $0.00099 | 12–48 hrs | 7-10 year compliance |

## Hands-On
```bash
# Create bucket with lifecycle, versioning, encryption
aws s3 mb s3://my-data-lake
aws s3api put-bucket-versioning --bucket my-data-lake --versioning-configuration Status=Enabled
aws s3api put-bucket-encryption --bucket my-data-lake \
  --server-side-encryption-configuration '{"Rules":[{"ApplyServerSideEncryptionByDefault":{"SSEAlgorithm":"AES256"}}]}'
```

## Next Steps
- [Networking](../07-networking/)
- [Databases](../08-databases/)
