# Testing Framework Setup for BE-101

## Tools
- JUnit 5 for unit testing
- Mockito for mocking dependencies
- Spring Boot Test for integration testing
- JaCoCo for code coverage

## Setup Steps
1. Include dependencies in pom.xml
2. Configure test profiles and databases
3. Write unit tests for service and repository layers
4. Write integration tests for REST endpoints and Kafka integration
5. Generate coverage reports

## Notes
- Use embedded Kafka for integration tests
- Use Testcontainers for PostgreSQL

---

This document guides the testing framework setup for BE-101.