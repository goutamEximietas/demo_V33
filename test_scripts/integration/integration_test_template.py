"""
Integration Test Template for Backend API Endpoints

This template provides a basic structure for writing integration tests using pytest and requests.

Instructions:
- Replace example_api_call with actual API endpoints.
- Add setup and teardown as needed.
"""

import pytest
import requests

BASE_URL = "http://localhost:8000/api"

# Example API call function

def example_api_call():
    response = requests.get(f"{BASE_URL}/tasks")
    return response

# Integration tests

def test_get_tasks():
    response = example_api_call()
    assert response.status_code == 200
    assert isinstance(response.json(), list)

# Add more tests below
