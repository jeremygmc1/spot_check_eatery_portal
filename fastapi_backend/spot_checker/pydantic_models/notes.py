from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class Note(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    license_no: str
    employee_id: str
    note: str
    created_at: str 
    updated_at: str
    
class NoteCreate(BaseModel):
    license_no: str
    employee_id: str
    note: str
    
class NoteResponse(BaseModel):
    success: bool
    error_message: str
    note: Optional[Note] = None