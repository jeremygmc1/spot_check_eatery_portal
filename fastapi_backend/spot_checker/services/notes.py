import json
from pathlib import Path
from datetime import datetime
import tempfile
import shutil
from typing import List
import uuid
from spot_checker.pydantic_models.notes import Note, NoteCreate

class NotesService:
    def __init__(self, notes_file: str = "spot_checker/fixtures/notes.json"):
        self.notes_file = Path(notes_file)
        
    def _load_notes(self) -> List[Note]:
        with open(self.notes_file, 'r') as f:
            data = json.load(f)
            notes = [Note(**note) for note in data]
        return notes
    
    def save_notes(self, notes: List[Note]) -> None:
        temp_fd, temp_path = tempfile.mkstemp(
            dir=self.notes_file.parent,
            suffix='.json'
        )
        
        try:
            with open(temp_fd, 'w') as f:
                json.dump([note.dict() for note in notes], f, indent=4)
            
            shutil.move(temp_path, self.notes_file)
            
        except Exception as e:
            if Path(temp_path).exists():
                Path(temp_path).unlink()
            raise e
            
    def add_note(self, note_create: NoteCreate) -> Note:
        notes = self._load_notes()
        new_note = Note(
            id=str(uuid.uuid4()),
            license_no=note_create.license_no,
            employee_id=note_create.employee_id,
            note=note_create.note,
            created_at=datetime.now().isoformat(),
            updated_at=datetime.now().isoformat()
        )
        notes.append(new_note)
        self.save_notes(notes)
        
        return new_note
    
    def get_notes_by_employee_id(self, employee_id: str) -> List[Note]:
        notes = self._load_notes()
        return [note for note in notes if note.employee_id == employee_id]
    
    def get_notes_by_employee_and_license(self, employee_id: str, license_no: str) -> List[Note]:
        notes = self._load_notes()
        return [note for note in notes if note.employee_id == employee_id and note.license_no == license_no]