from pydantic import BaseModel
from typing import Optional

class EateryList(BaseModel):
    license_no: str
    eatery_name: str
    owner_name: str
    owner_contact_no: str
    last_checked_date: str
    last_check_by_eid: str
    last_check_by_name: str
    
class EateryListResponse(BaseModel):
    success: bool
    error_message: Optional[str] = None
    eateries: Optional[list[EateryList]] = None