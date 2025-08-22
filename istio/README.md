# Istio Service Mesh Setup

This directory contains manifests and configuration for deploying Istio service mesh with JWT validation and RBAC policies.

## Installation

- Install Istio using the provided `istio-install.yaml` or via istioctl/Helm.

## JWT Validation

- Apply `jwt-policy.yaml` to enforce JWT token validation on services.

## RBAC Policies

- Apply `rbac-policy.yaml` to restrict access based on service accounts.

## Notes

- Adjust issuer and JWKS URI in `jwt-policy.yaml` to match your identity provider.
- Ensure service accounts are properly configured.
