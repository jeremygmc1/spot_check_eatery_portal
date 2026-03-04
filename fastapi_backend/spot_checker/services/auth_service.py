import json
from pathlib import Path
from typing import Optional, Dict

class AuthService:
    def __init__(self, employees_file: str = "spot_checker/fixtures/employees.json"):
        self.employees_file = Path(employees_file)
        self._employees_cache = None
    
    def _load_employees(self) -> Dict[str, Dict]:
        if self._employees_cache is None:
            with open(self.employees_file, 'r') as f:
                data = json.load(f)
                employees_list = data.get("employees", [])
                
                self._employees_cache = {
                    emp["eid"]: emp for emp in employees_list
                }
        
        return self._employees_cache
    
    def authenticate(self, employee_id: str, password_hash: str) -> Optional[Dict]:
        employees = self._load_employees()
        employee = employees.get(employee_id)
        if not employee:
            return None
        
        if employee.get("password_hash") == password_hash:
            return {
                "eid": employee_id,
                "name": employee.get("name")
            }
        
        return None