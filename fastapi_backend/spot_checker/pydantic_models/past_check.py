from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class PastCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    license_no: str
    employee_id: str
    eatery_name: str
    check_date: str
    
class PastCheckCreate(BaseModel):
    license_no: str
    employee_id: str
    eatery_name: str