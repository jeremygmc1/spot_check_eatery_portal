from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from spot_checker.services.auth_service import AuthService
from spot_checker.services.eatery_list import EateryListService
from spot_checker.services.notes import NotesService
from spot_checker.services.past_checks import PastChecksService
from spot_checker.pydantic_models.login import LoginRequest, LoginResponse
from spot_checker.pydantic_models.eatery_list import EateryListResponse
from spot_checker.pydantic_models.notes import Note, NoteCreate, NoteResponse
from spot_checker.pydantic_models.past_check import PastCheck, PastCheckCreate

app = FastAPI()
origins = ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_auth_service() -> AuthService:
    return AuthService()

def get_eatery_list_service() -> EateryListService:
    return EateryListService()

def get_notes_service() -> NotesService:
    return NotesService()

def get_past_checks_service() -> PastChecksService:
    return PastChecksService()

# Assignment 1a: Create endpoint for login
#     - path: "/login"
#     - data file can be found in "spot_checker/fixtures/employees.json"
@app.post("/login", response_model=LoginResponse, tags=["Authentication"])
def authenticate_login(request: LoginRequest, auth_service: AuthService = Depends(get_auth_service)):
    
    employee = auth_service.authenticate(request.eid, request.passwordHash)
    if employee:
        return LoginResponse(success=True, 
                             message="Login successful", 
                             eid=employee["eid"], 
                             name=employee["name"])
    else:
        return LoginResponse(success=False, message="Invalid credentials")


# Assignment 1b: Create endpoint for retrieving eatery list
#     - path: "/get-check-check-list/{employee_id}"
#     - data file can be found in "spot_checker/fixtures/personalized_eatery_list.json"
@app.get("/get-check-check-list/{employee_id}", response_model=EateryListResponse, tags=["Eatery List"])
def get_personalised_list(employee_id: str, eatery_list_service: EateryListService = Depends(get_eatery_list_service)):
    eatery_lists = eatery_list_service.get_all_eatery_lists_by_employee_id(employee_id)
    if eatery_lists:
        return EateryListResponse(success=True, eateries=eatery_lists)
    else:
        return EateryListResponse(success=False, error_message=eatery_lists.get("error_message"))
    

# Assignment 2b: Endpoints for notes and past checks
# Get notes by employee_id
@app.get("/notes/{employee_id}", response_model=list[Note], tags=["Notes"])
def get_notes_by_employee_id(employee_id: str, notes_service: NotesService = Depends(get_notes_service)):
    notes = notes_service.get_notes_by_employee_id(employee_id)
    return notes

# Get notes by both employee_id and license_no
@app.get("/notes/{employee_id}/{license_no}", response_model=list[Note], tags=["Notes"])
def get_notes_by_employee_and_license(employee_id: str, license_no: str, notes_service: NotesService = Depends(get_notes_service)):
    notes = notes_service.get_notes_by_employee_and_license(employee_id, license_no)
    return notes

# Add a new note
@app.post("/notes", response_model=NoteResponse, tags=["Notes"])
def add_note(note_create: NoteCreate, notes_service: NotesService = Depends(get_notes_service)):
    try:
        new_note = notes_service.add_note(note_create)
        return NoteResponse(success=True, error_message="", note=new_note)
    except Exception as e:
        return NoteResponse(success=False, error_message=str(e), note=None)
    
# Log a new eatery check
@app.post("/past-checks", response_model=PastCheck, tags=["Past Checks"])
def log_eatery_check(check_create: PastCheckCreate, past_checks_service: PastChecksService = Depends(get_past_checks_service)):
    new_check = past_checks_service.add_check(check_create)
    return new_check

# Get all past checks by employee
@app.get("/past-checks/{employee_id}", response_model=list[PastCheck], tags=["Past Checks"])
def get_past_checks_by_employee(employee_id: str, past_checks_service: PastChecksService = Depends(get_past_checks_service)):
    checks = past_checks_service.get_checks_by_employee(employee_id)
    return checks