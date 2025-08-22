# Secrets Management with AWS Secrets Manager

This directory contains Kubernetes manifests and instructions for securely injecting secrets from AWS Secrets Manager into pods using the Secrets Store CSI driver.

## Prerequisites

- AWS Secrets Manager configured with required secrets.
- Kubernetes cluster with AWS Secrets Manager CSI driver installed.

## Usage

1. Deploy the SecretProviderClass manifest.
2. Reference the SecretProviderClass in your pod spec volumes.
3. Secrets will be mounted as files inside the pod securely.

## Security Best Practices

- Use IAM roles for service accounts to restrict access.
- Rotate secrets regularly.
- Avoid storing secrets in plain text in manifests.
