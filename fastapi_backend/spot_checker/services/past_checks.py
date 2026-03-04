import json
from pathlib import Path
from datetime import datetime
from typing import List
import uuid
import shutil
import tempfile
from spot_checker.pydantic_models.past_check import PastCheck, PastCheckCreate

class PastChecksService:
    def __init__(self, past_checks_file: str = "spot_checker/fixtures/past_checks.json"):
        self.past_checks_file = Path(past_checks_file)
        
    def _load_past_checks(self) -> List[PastCheck]:
        if not self.past_checks_file.exists():
            return []
            
        with open(self.past_checks_file, 'r') as f:
            data = json.load(f)
            past_checks = [PastCheck(**check) for check in data]
        return past_checks
    
    def save_past_checks(self, past_checks: List[PastCheck]) -> None:
        temp_fd, temp_path = tempfile.mkstemp(
            dir=self.past_checks_file.parent,
            suffix='.json'
        )
        
        try:
            with open(temp_fd, 'w') as f:
                json.dump([check.dict() for check in past_checks], f, indent=4)
            shutil.move(temp_path, self.past_checks_file)
        except Exception as e:
            if Path(temp_path).exists():
                Path(temp_path).unlink()
            raise e
            
    def add_check(self, check_create: PastCheckCreate) -> PastCheck:
        past_checks = self._load_past_checks()
        
        new_check = PastCheck(
            id=str(uuid.uuid4()),
            license_no=check_create.license_no,
            employee_id=check_create.employee_id,
            eatery_name=check_create.eatery_name,
            check_date=datetime.now().isoformat()
        )
        
        past_checks.append(new_check)
        self.save_past_checks(past_checks)
        
        return new_check
    
    def get_checks_by_employee(self, employee_id: str) -> List[PastCheck]:
        """Get all past checks by an employee."""
        past_checks = self._load_past_checks()
        filtered = [check for check in past_checks if check.employee_id == employee_id]
        # Sort by most recent first
        filtered.sort(key=lambda x: x.check_date, reverse=True)
        return filtered