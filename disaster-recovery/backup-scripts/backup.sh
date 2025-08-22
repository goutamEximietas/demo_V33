#!/bin/bash
# Backup script for EKS cluster resources and persistent volumes

echo "Starting backup at $(date)"

# Backup Kubernetes resources
kubectl get all --all-namespaces -o yaml > backup/k8s-resources-$(date +%F-%H%M%S).yaml

# Backup persistent volumes (example for EBS snapshots)
# Requires AWS CLI configured with appropriate permissions
VOLUME_IDS=$(aws ec2 describe-volumes --filters Name=tag:Backup,Values=true --query "Volumes[].VolumeId" --output text)
for VOLUME_ID in $VOLUME_IDS; do
  aws ec2 create-snapshot --volume-id $VOLUME_ID --description "Backup $(date)"
done

echo "Backup completed at $(date)"
