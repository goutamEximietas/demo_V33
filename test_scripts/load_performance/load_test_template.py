"""
Load and Performance Test Template using Locust

This template provides a basic structure for load testing using Locust.

Instructions:
- Define user behavior and tasks.
- Configure load parameters.
"""

from locust import HttpUser, task, between

class TaskManagementUser(HttpUser):
    wait_time = between(1, 5)

    @task(3)
    def get_tasks(self):
        self.client.get("/api/tasks")

    @task(1)
    def create_task(self):
        self.client.post("/api/tasks", json={"title": "Test Task", "description": "Load test task"})

# To run: locust -f load_test_template.py
