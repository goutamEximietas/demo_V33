# Frontend Architecture and Technology Stack

## Overview
This document outlines the frontend architecture and technology stack for the task management web application.

## Architecture
- Framework: React (Functional Components with Hooks)
- State Management: Redux Toolkit for global state management
- Routing: React Router v6
- Styling: CSS Modules with SASS preprocessing
- Build Tools: Vite for fast development and build
- Testing: Jest and React Testing Library for unit and integration tests; Playwright for E2E tests

## Libraries
- Axios for HTTP requests
- React Query for server state caching and synchronization
- Formik and Yup for form handling and validation
- OAuth2 client library for authentication flows

## Folder Structure
- src/components: UI components
- src/services: API service calls
- src/hooks: Custom React hooks
- src/utils: Utility functions
- docs: Documentation

## Coding Standards
- ESLint with Airbnb style guide
- Prettier for code formatting

## Error Handling
- Centralized error boundary component
- User-friendly error messages

## Offline Support
- Local storage and IndexedDB for offline data caching
- Background sync using service workers

