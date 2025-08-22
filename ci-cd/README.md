# CI/CD Pipeline

This pipeline automates the build, test, security scanning, and deployment processes for the application.

Stages:
- build: Builds and pushes Docker images
- test: Runs unit tests
- security_scan: Performs security scans
- deploy: Deploys to Kubernetes cluster

Usage:
- Push code to the main branch to trigger the pipeline.
- Ensure Docker credentials are configured in CI environment.
