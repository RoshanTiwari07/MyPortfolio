# Design Document: FastAPI Backend Migration

## Overview

This design document outlines the migration of the portfolio backend from Go to FastAPI (Python). The new backend will maintain API compatibility with the existing Go implementation while leveraging FastAPI's modern features including automatic OpenAPI documentation, Pydantic validation, and async support.

The migration will replace the Go server (using Gorilla Mux) with a FastAPI application using Uvicorn as the ASGI server. All existing endpoints will be preserved with identical request/response formats to ensure zero-downtime migration.

## Architecture

### High-Level Architecture

```
┌─────────────────┐
│  Next.js        │
│  Frontend       │
│  (Port 3000)    │
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────┐
│  FastAPI        │
│  Backend        │
│  (Port 8080)    │
├─────────────────┤
│  • CORS         │
│  • Rate Limit   │
│  • Validation   │
│  • Logging      │
└─────────────────┘
```

### Technology Stack

- **Framework**: FastAPI 0.104+
- **ASGI Server**: Uvicorn with standard workers
- **Validation**: Pydantic v2
- **Rate Limiting**: slowapi (FastAPI-compatible rate limiting)
- **CORS**: FastAPI built-in CORSMiddleware
- **Python Version**: 3.11+
- **Container**: Python slim-based Docker image

### Project Structure

```
backend/
├── main.py                 # FastAPI application entry point
├── models.py              # Pydantic models for request/response
├── middleware.py          # Custom middleware (rate limiting, CORS)
├── routers/
│   ├── health.py         # Health check endpoint
│   ├── contact.py        # Contact form endpoint
│   └── metrics.py        # Metrics endpoint
├── utils/
│   ├── rate_limiter.py   # Rate limiting utilities
│   └── validators.py     # Custom validators
├── requirements.txt       # Python dependencies
├── Dockerfile            # Container definition
└── README.md             # Setup documentation
```

## Components and Interfaces

### 1. Main Application (main.py)

**Responsibility**: Initialize FastAPI app, configure middleware, register routers

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

app = FastAPI(
    title="Portfolio Backend API",
    version="1.0.0",
    description="Backend API for DevOps Portfolio"
)

# Rate limiter configuration
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(health_router, prefix="/api")
app.include_router(contact_router, prefix="/api")
app.include_router(metrics_router, prefix="/api")
```

### 2. Data Models (models.py)

**Responsibility**: Define request/response schemas with validation

```python
from pydantic import BaseModel, EmailStr, Field, field_validator
from datetime import datetime
from typing import Dict

class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(..., min_length=10, max_length=1000)
    
    @field_validator('name', 'message')
    def strip_whitespace(cls, v):
        return v.strip()

class ContactResponse(BaseModel):
    status: str
    id: str
    message: str
    timestamp: str

class ErrorResponse(BaseModel):
    error: str
    code: int
    message: str

class HealthResponse(BaseModel):
    status: str
    timestamp: str
    version: str
    uptime: str
    environment: str
    services: Dict[str, str]

class MetricsResponse(BaseModel):
    system: Dict[str, float]
    application: Dict[str, any]
    infrastructure: Dict[str, int]
    timestamp: str
```

### 3. Health Router (routers/health.py)

**Responsibility**: Handle health check requests

```python
from fastapi import APIRouter
from datetime import datetime
from models import HealthResponse

router = APIRouter()

@router.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="healthy",
        timestamp=datetime.utcnow().isoformat() + "Z",
        version="1.0.0",
        uptime="847d 12h 34m",
        environment="production",
        services={
            "api": "online",
            "database": "online",
            "cache": "online"
        }
    )
```

### 4. Contact Router (routers/contact.py)

**Responsibility**: Handle contact form submissions with rate limiting

```python
from fastapi import APIRouter, Request, HTTPException
from slowapi import Limiter
from slowapi.util import get_remote_address
import time
import logging
from models import ContactRequest, ContactResponse, ErrorResponse

router = APIRouter()
limiter = Limiter(key_func=get_remote_address)
logger = logging.getLogger(__name__)

@router.post("/contact", response_model=ContactResponse)
@limiter.limit("5/minute")
async def contact_handler(request: Request, contact: ContactRequest):
    # Simulate processing time
    time.sleep(1)
    
    # Generate unique message ID
    message_id = f"msg_{int(time.time())}"
    
    # Log contact submission
    logger.info(
        f"Contact form submission: Name={contact.name}, "
        f"Email={contact.email}, ID={message_id}"
    )
    
    return ContactResponse(
        status="delivered",
        id=message_id,
        message="Message received successfully. I'll get back to you soon!",
        timestamp=datetime.utcnow().isoformat() + "Z"
    )
```

### 5. Metrics Router (routers/metrics.py)

**Responsibility**: Generate and return simulated metrics

```python
from fastapi import APIRouter
from datetime import datetime
import time
from models import MetricsResponse

router = APIRouter()

@router.get("/metrics", response_model=MetricsResponse)
async def metrics_handler():
    current_time = int(time.time())
    
    return MetricsResponse(
        system={
            "cpu_usage": 23.4 + (current_time % 10) - 5,
            "memory_usage": 67.8 + (current_time % 8) - 4,
            "network_io": 45.2 + (current_time % 12) - 6,
            "response_time": 89 + (current_time % 20) - 10
        },
        application={
            "uptime": "847d 12h 34m",
            "requests_total": 15847,
            "errors_total": 23,
            "active_users": 156
        },
        infrastructure={
            "pods_running": 12,
            "services_active": 8,
            "deployments": 5,
            "namespaces": 3
        },
        timestamp=datetime.utcnow().isoformat() + "Z"
    )
```

### 6. Rate Limiter Configuration

**Responsibility**: Configure rate limiting per IP address

The rate limiting will be handled by the `slowapi` library, which provides a decorator-based approach compatible with FastAPI. Configuration:

- **Rate**: 5 requests per minute per IP
- **Key Function**: Extract IP from `X-Forwarded-For` header or `request.client.host`
- **Storage**: In-memory (suitable for single-instance deployment)
- **Response**: 429 status code with custom error message

### 7. Docker Configuration

**Dockerfile Structure**:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose port
EXPOSE 8080

# Health check support
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD python -c "import requests; requests.get('http://localhost:8080/api/health')"

# Run application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
```

**Dependencies (requirements.txt)**:
```
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0
pydantic[email]==2.5.0
slowapi==0.1.9
python-multipart==0.0.6
```

## Data Models

### Request Models

**ContactRequest**:
- `name`: string (2-100 chars, required)
- `email`: valid email address (required)
- `message`: string (10-1000 chars, required)

### Response Models

**ContactResponse**:
- `status`: string (e.g., "delivered")
- `id`: string (format: "msg_{timestamp}")
- `message`: string (success message)
- `timestamp`: string (ISO 8601 format)

**HealthResponse**:
- `status`: string (e.g., "healthy")
- `timestamp`: string (ISO 8601 format)
- `version`: string (e.g., "1.0.0")
- `uptime`: string (e.g., "847d 12h 34m")
- `environment`: string (e.g., "production")
- `services`: object with service statuses

**MetricsResponse**:
- `system`: object with CPU, memory, network, response time
- `application`: object with uptime, requests, errors, users
- `infrastructure`: object with pods, services, deployments, namespaces
- `timestamp`: string (ISO 8601 format)

**ErrorResponse**:
- `error`: string (error type identifier)
- `code`: integer (HTTP status code)
- `message`: string (human-readable error message)

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: API Response Schema Consistency

*For any* valid request to any endpoint, the response SHALL match the defined Pydantic model schema exactly, including all required fields and correct data types.

**Validates: Requirements 1.1, 1.2, 1.3**

### Property 2: Rate Limiting Enforcement

*For any* IP address making more than 5 requests to `/api/contact` within a 60-second window, the 6th and subsequent requests SHALL receive a 429 status code until the window resets.

**Validates: Requirements 3.1, 3.2, 3.3**

### Property 3: Input Validation Rejection

*For any* contact request with invalid data (name too short/long, invalid email, message too short/long), the API SHALL return a 400 status code with validation error details.

**Validates: Requirements 2.1, 2.2, 2.3, 2.6**

### Property 4: Unique Message ID Generation

*For any* two successful contact form submissions, the generated message IDs SHALL be unique (no collisions).

**Validates: Requirements 2.4**

### Property 5: CORS Header Presence

*For any* request to any endpoint, the response SHALL include appropriate CORS headers allowing cross-origin requests from the frontend.

**Validates: Requirements 1.4, 1.5**

### Property 6: Health Check Availability

*For any* GET request to `/api/health`, the endpoint SHALL return a 200 status code with all required health information fields populated.

**Validates: Requirements 4.1, 4.2, 4.3, 4.4**

### Property 7: Metrics Value Variation

*For any* two consecutive requests to `/api/metrics` made at different times, at least one metric value SHALL differ to simulate real-time data.

**Validates: Requirements 5.6**

### Property 8: Error Response Format Consistency

*For any* error condition (400, 405, 429), the response SHALL be a JSON object containing `error`, `code`, and `message` fields.

**Validates: Requirements 6.1, 6.2, 6.3, 6.4**

### Property 9: Response Time Performance

*For any* valid contact request, the response SHALL be returned within 2 seconds.

**Validates: Requirements 2.7**

### Property 10: IP Address Extraction

*For any* request with an `X-Forwarded-For` header, the rate limiter SHALL use the forwarded IP address instead of the direct connection IP.

**Validates: Requirements 3.5**

## Error Handling

### Error Categories

1. **Validation Errors (400)**
   - Invalid JSON format
   - Missing required fields
   - Field value constraints violated
   - Invalid email format

2. **Rate Limit Errors (429)**
   - Too many requests from same IP
   - Custom error message with retry guidance

3. **Method Not Allowed (405)**
   - Unsupported HTTP method for endpoint

4. **Server Errors (500)**
   - Unexpected exceptions
   - Logged with full stack trace

### Error Response Format

All errors return consistent JSON structure:
```json
{
  "error": "error_type_identifier",
  "code": 400,
  "message": "Human-readable error description"
}
```

### Exception Handling Strategy

- **Pydantic ValidationError**: Automatically converted to 422 by FastAPI, custom handler converts to 400
- **RateLimitExceeded**: Custom handler returns 429 with appropriate message
- **Generic Exception**: Catch-all handler logs error and returns 500

## Testing Strategy

### Unit Tests

Unit tests will verify specific examples and edge cases:

1. **Endpoint Tests**
   - Test each endpoint returns correct status code
   - Test response matches expected schema
   - Test CORS headers are present

2. **Validation Tests**
   - Test minimum/maximum length constraints
   - Test email validation
   - Test whitespace handling

3. **Error Handling Tests**
   - Test invalid JSON returns 400
   - Test missing fields return 400
   - Test wrong HTTP method returns 405

4. **Rate Limiting Tests**
   - Test 5 requests succeed
   - Test 6th request returns 429
   - Test rate limit resets after time window

### Property-Based Tests

Property tests will verify universal properties across all inputs using Hypothesis:

1. **Property 1: API Response Schema Consistency**
   - Generate random valid requests
   - Verify all responses match Pydantic schemas
   - **Feature: fastapi-backend-migration, Property 1**

2. **Property 2: Rate Limiting Enforcement**
   - Generate sequences of requests from same IP
   - Verify rate limit triggers at correct threshold
   - **Feature: fastapi-backend-migration, Property 2**

3. **Property 3: Input Validation Rejection**
   - Generate invalid contact requests (various constraint violations)
   - Verify all return 400 with error details
   - **Feature: fastapi-backend-migration, Property 3**

4. **Property 4: Unique Message ID Generation**
   - Generate multiple concurrent contact requests
   - Verify all message IDs are unique
   - **Feature: fastapi-backend-migration, Property 4**

5. **Property 5: CORS Header Presence**
   - Generate requests to all endpoints
   - Verify CORS headers present in all responses
   - **Feature: fastapi-backend-migration, Property 5**

### Integration Tests

- Test full request/response cycle
- Test Docker container startup and health check
- Test frontend-backend integration

### Testing Framework

- **Unit/Integration**: pytest with pytest-asyncio
- **Property-Based**: Hypothesis
- **HTTP Testing**: httpx (async HTTP client)
- **Minimum Iterations**: 100 per property test

### Test Configuration

```python
# pytest.ini
[pytest]
asyncio_mode = auto
testpaths = tests
python_files = test_*.py
python_classes = Test*
python_functions = test_*

# Hypothesis settings
[hypothesis]
max_examples = 100
deadline = 2000  # 2 seconds per test case
```

## Migration Strategy

### Phase 1: Development
1. Create new FastAPI application structure
2. Implement all endpoints with identical API contracts
3. Write comprehensive tests
4. Verify all properties pass

### Phase 2: Docker Integration
1. Create new Dockerfile for FastAPI
2. Update docker-compose.yml to use new backend
3. Test container startup and health checks
4. Verify resource limits are appropriate

### Phase 3: Deployment
1. Build and test Docker images locally
2. Deploy to staging environment
3. Run integration tests against staging
4. Deploy to production
5. Monitor for errors

### Rollback Plan

If issues arise:
1. Revert docker-compose.yml to use Go backend
2. Restart containers
3. Frontend continues working (API contract unchanged)

## Performance Considerations

- **Async Endpoints**: Use `async def` for all endpoints to support concurrent requests
- **Memory Usage**: Target <128MB under normal load (similar to Go backend)
- **Startup Time**: Target <10 seconds (similar to Go backend)
- **Response Time**: Contact endpoint <2 seconds (includes 1s simulated delay)

## Security Considerations

- **Rate Limiting**: Prevents abuse of contact form
- **Input Validation**: Pydantic validates all inputs automatically
- **CORS**: Configured to allow frontend origin
- **Logging**: Sensitive data (email content) logged for debugging but should be sanitized in production
- **Dependencies**: Regular updates for security patches
