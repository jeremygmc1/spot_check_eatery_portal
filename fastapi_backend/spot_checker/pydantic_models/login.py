from pydantic import BaseModel
from typing import Optional

class LoginRequest(BaseModel):
    eid: str
    passwordHash: str

class LoginResponse(BaseModel):
    success: bool
    error_message: Optional[str] = None
    eid: Optional[str] = None
    name: Optional[str] = None