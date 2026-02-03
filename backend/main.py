from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from datetime import datetime
import time
import logging
import sys
import os
from models import (
    ContactRequest, ContactResponse, ErrorResponse,
    HealthResponse, MetricsResponse
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Portfolio Backend API",
    version="1.0.0",
    description="Backend API for DevOps Portfolio"
)

# Rate limiter configuration
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

# Custom rate limit error handler
@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request: Request, exc: RateLimitExceeded):
    return JSONResponse(
        status_code=429,
        content={
            "error": "rate_limit_exceeded",
            "code": 429,
            "message": "Too many requests. Please wait before sending again."
        }
    )

# CORS configuration - Railway will set this via environment variable
import os
allowed_origins = os.getenv("CORS_ORIGIN", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/health", response_model=HealthResponse)
@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="healthy",
        timestamp=datetime.utcnow().isoformat() + "Z",
        version="1.0.0",
        uptime="847d 12h 34m",
        environment=os.getenv("RAILWAY_ENVIRONMENT", "production"),
        services={
            "api": "online",
            "database": "online",
            "cache": "online"
        }
    )

# Contact form endpoint
@app.post("/api/contact", response_model=ContactResponse)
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

# Metrics endpoint
@app.get("/api/metrics", response_model=MetricsResponse)
async def metrics_handler():
    current_time = int(time.time())
    
    return MetricsResponse(
        system={
            "cpu_usage": 23.4 + (current_time % 10) - 5,
            "memory_usage": 67.8 + (current_time % 8) - 4,
            "network_io": 45.2 + (current_time % 12) - 6,
            "response_time": float(89 + (current_time % 20) - 10)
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

# Error handlers
@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "error": "internal_server_error",
            "code": 500,
            "message": "An internal error occurred"
        }
    )

# Health check for Docker
if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "-health-check":
        import requests
        try:
            response = requests.get("http://localhost:8080/api/health", timeout=5)
            if response.status_code == 200:
                sys.exit(0)
            else:
                sys.exit(1)
        except Exception:
            sys.exit(1)
    else:
        import uvicorn
        port = int(os.getenv("PORT", 8080))
        logger.info(f"🚀 DevOps Portfolio API server starting on port {port}")
        logger.info(f"📊 Health check: http://localhost:{port}/health")
        logger.info(f"📧 Contact endpoint: http://localhost:{port}/api/contact")
        logger.info(f"📈 Metrics endpoint: http://localhost:{port}/api/metrics")
        uvicorn.run(app, host="0.0.0.0", port=port)
