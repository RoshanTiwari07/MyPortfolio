# Implementation Plan: FastAPI Backend Migration

## Overview

This plan outlines the step-by-step migration from the Go backend to FastAPI. Each task builds incrementally, ensuring the new backend maintains full API compatibility with the existing implementation.

## Tasks

- [ ] 1. Set up FastAPI project structure
  - Create backend directory structure with routers, models, and utils folders
  - Create requirements.txt with FastAPI, Uvicorn, Pydantic, slowapi dependencies
  - Create main.py with basic FastAPI app initialization
  - _Requirements: 8.1, 8.2, 8.5_

- [ ] 2. Implement data models with Pydantic
  - [ ] 2.1 Create models.py with all request/response models
    - Define ContactRequest with validation constraints
    - Define ContactResponse, HealthResponse, MetricsResponse
    - Define ErrorResponse model
    - Add field validators for whitespace stripping
    - _Requirements: 2.1, 2.2, 2.3, 6.4_

  - [ ] 2.2 Write property test for model validation
    - **Property 3: Input Validation Rejection**
    - **Validates: Requirements 2.1, 2.2, 2.3, 2.6**

- [ ] 3. Implement health check endpoint
  - [ ] 3.1 Create routers/health.py with health check handler
    - Implement GET /api/health endpoint
    - Return status, timestamp, version, uptime, environment, services
    - Use HealthResponse model for response
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [ ] 3.2 Write unit tests for health endpoint
    - Test 200 status code returned
    - Test all required fields present
    - Test timestamp format is ISO 8601
    - _Requirements: 4.1, 4.2, 4.3_

  - [ ] 3.3 Write property test for health endpoint
    - **Property 6: Health Check Availability**
    - **Validates: Requirements 4.1, 4.2, 4.3, 4.4**

- [ ] 4. Implement metrics endpoint
  - [ ] 4.1 Create routers/metrics.py with metrics handler
    - Implement GET /api/metrics endpoint
    - Generate simulated system metrics with time-based variation
    - Generate application and infrastructure metrics
    - Use MetricsResponse model for response
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

  - [ ] 4.2 Write unit tests for metrics endpoint
    - Test 200 status code returned
    - Test all metric categories present
    - Test metric values are within expected ranges
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [ ] 4.3 Write property test for metrics variation
    - **Property 7: Metrics Value Variation**
    - **Validates: Requirements 5.6**

- [ ] 5. Checkpoint - Ensure basic endpoints work
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Implement rate limiting
  - [ ] 6.1 Configure slowapi rate limiter in main.py
    - Initialize Limiter with get_remote_address key function
    - Add rate limiter to app state
    - Add RateLimitExceeded exception handler
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [ ] 6.2 Write unit tests for rate limiting
    - Test 5 requests succeed
    - Test 6th request returns 429
    - Test error response format
    - Test X-Forwarded-For header handling
    - _Requirements: 3.1, 3.2, 3.3, 3.5_

  - [ ] 6.3 Write property test for rate limiting
    - **Property 2: Rate Limiting Enforcement**
    - **Validates: Requirements 3.1, 3.2, 3.3**

  - [ ] 6.4 Write property test for IP extraction
    - **Property 10: IP Address Extraction**
    - **Validates: Requirements 3.5**

- [ ] 7. Implement contact form endpoint
  - [ ] 7.1 Create routers/contact.py with contact handler
    - Implement POST /api/contact endpoint
    - Apply rate limiting decorator (5/minute)
    - Generate unique message ID with timestamp
    - Add logging for contact submissions
    - Add 1 second simulated processing delay
    - Use ContactRequest and ContactResponse models
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_

  - [ ] 7.2 Write unit tests for contact endpoint
    - Test valid contact request returns 200
    - Test invalid requests return 400
    - Test message ID format is correct
    - Test response time is under 2 seconds
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.6, 2.7_

  - [ ] 7.3 Write property test for unique message IDs
    - **Property 4: Unique Message ID Generation**
    - **Validates: Requirements 2.4**

  - [ ] 7.4 Write property test for response time
    - **Property 9: Response Time Performance**
    - **Validates: Requirements 2.7**

- [ ] 8. Configure CORS middleware
  - [ ] 8.1 Add CORSMiddleware to main.py
    - Configure allow_origins, allow_methods, allow_headers
    - Support OPTIONS preflight requests
    - _Requirements: 1.4, 1.5_

  - [ ] 8.2 Write property test for CORS headers
    - **Property 5: CORS Header Presence**
    - **Validates: Requirements 1.4, 1.5**

- [ ] 9. Implement error handling
  - [ ] 9.1 Add custom exception handlers
    - Handle ValidationError and convert to 400
    - Handle RateLimitExceeded and return 429
    - Handle generic exceptions and return 500
    - Ensure all errors use ErrorResponse format
    - Add error logging
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 9.2 Write unit tests for error handling
    - Test invalid JSON returns 400
    - Test missing fields return 400
    - Test wrong HTTP method returns 405
    - Test all errors have consistent format
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [ ] 9.3 Write property test for error response format
    - **Property 8: Error Response Format Consistency**
    - **Validates: Requirements 6.1, 6.2, 6.3, 6.4**

- [ ] 10. Register all routers in main.py
  - [ ] 10.1 Import and register health, contact, metrics routers
    - Add /api prefix to all routers
    - Verify all endpoints accessible
    - _Requirements: 1.1, 1.2, 1.3_

  - [ ] 10.2 Write property test for API schema consistency
    - **Property 1: API Response Schema Consistency**
    - **Validates: Requirements 1.1, 1.2, 1.3**

- [ ] 11. Checkpoint - Ensure all endpoints and tests work
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 12. Create Dockerfile for FastAPI backend
  - [ ] 12.1 Write Dockerfile with Python 3.11 slim base
    - Copy requirements.txt and install dependencies
    - Copy application code
    - Expose port 8080
    - Add health check command
    - Set CMD to run uvicorn
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_

  - [ ] 12.2 Test Docker build and container startup
    - Build Docker image
    - Run container and verify startup time
    - Test health check works
    - Verify memory usage under load
    - _Requirements: 7.1, 7.5, 7.6, 7.7_

- [ ] 13. Update docker-compose.yml
  - [ ] 13.1 Update backend service configuration
    - Change build context to use new Dockerfile
    - Keep same port mappings (8080)
    - Keep same environment variables
    - Keep same resource limits
    - Update health check command
    - _Requirements: 7.2, 7.3, 7.7_

  - [ ] 13.2 Test docker-compose startup
    - Run docker-compose up
    - Verify both frontend and backend start
    - Test frontend can communicate with backend
    - Verify health checks pass
    - _Requirements: 7.5, 7.6_

- [ ] 14. Create README documentation
  - [ ] 14.1 Write backend/README.md
    - Document setup instructions
    - Document running locally (without Docker)
    - Document running with Docker
    - Document API endpoints
    - Document environment variables
    - _Requirements: 8.3_

- [ ] 15. Final integration testing
  - [ ] 15.1 Run full test suite
    - Run all unit tests
    - Run all property tests
    - Verify 100+ iterations per property test
    - _Requirements: All_

  - [ ] 15.2 Test frontend-backend integration
    - Start both services with docker-compose
    - Test contact form submission from frontend
    - Test health check from frontend
    - Test metrics display from frontend
    - _Requirements: 1.1, 1.2, 1.3_

- [ ] 16. Final checkpoint - Production readiness
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties with 100+ iterations
- Unit tests validate specific examples and edge cases
- The migration maintains full API compatibility with the Go backend
