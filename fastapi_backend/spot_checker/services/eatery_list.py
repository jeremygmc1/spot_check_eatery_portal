import json
from pathlib import Path
from typing import Dict

class EateryListService:
    def __init__(self, eatery_list_file: str = "spot_checker/fixtures/personalized_eatery_list.json"):
        self.eatery_list_file = Path(eatery_list_file)
        self._eatery_lists_cache = None
    
    def _load_eatery_lists(self) -> Dict[str, Dict]:
        if self._eatery_lists_cache is None:
            with open(self.eatery_list_file, 'r') as f:
                    data = json.load(f)
                    self._eatery_lists_cache = data
                
        return self._eatery_lists_cache

    def get_all_eatery_lists_by_employee_id(self, employee_id: str) -> Dict[str, Dict]:
        eatery_lists = self._load_eatery_lists()
        return eatery_lists.get(employee_id, {})