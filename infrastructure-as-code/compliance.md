# Infrastructure as Code Compliance

## AWS-Exclusive Policy

- All infrastructure must be deployed using AWS services and tools.
- Use Terraform AWS provider modules exclusively.
- Avoid multi-cloud or non-AWS specific resources.

## Open Source First Policy

- Prefer open source tools and libraries for IaC.
- Avoid proprietary or closed-source solutions unless necessary.
- Document any exceptions with justification.

## Review Checklist

- [ ] Terraform scripts use AWS provider only.
- [ ] No proprietary modules or plugins used.
- [ ] Code is version controlled and peer-reviewed.
- [ ] Documentation is complete and up to date.
- [ ] Security best practices are followed (IAM roles, least privilege).
