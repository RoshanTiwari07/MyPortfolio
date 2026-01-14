from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Dict, Any

class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(..., min_length=10, max_length=1000)
    
    @field_validator('name', 'message')
    @classmethod
    def strip_whitespace(cls, v: str) -> str:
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
    application: Dict[str, Any]
    infrastructure: Dict[str, int]
    timestamp: str
