# Coding Assignment

- [Coding Assignment](#coding-assignment)
  - [Assignment Information](#assignment-information)
    - [Scope of Assignment](#scope-of-assignment)
    - [Technology Stack](#technology-stack)
  - [Scenario](#scenario)
  - [Guided Questions](#guided-questions)
    - [Frontend Overview](#frontend-overview)
    - [Backend Overview](#backend-overview)
    - [Assignment 1a: Login Feature](#assignment-1a-login-feature)
      - [Assignment 1ai: Unsuccessful Login](#assignment-1ai-unsuccessful-login)
      - [Assignment 1aii: Successful Login](#assignment-1aii-successful-login)
    - [Assignment 1b: Search Eatery License No. Feature](#assignment-1b-search-eatery-license-no-feature)
      - [Assignment 1bi: Unsuccessful Eatery Search](#assignment-1bi-unsuccessful-eatery-search)
      - [Assignment 1bii: Successful Eatery Search](#assignment-1bii-successful-eatery-search)
  - [Non-Guided Questions](#non-guided-questions)
    - [Assignment 2a: Display Eatery’s Information Neatly](#assignment-2a-display-eaterys-information-neatly)
    - [Assignment 2b: Note Submission](#assignment-2b-note-submission)
    - [Assignment 2c: Types of Offences](#assignment-2c-types-of-offences)
    - [Assignment 2d: Fix Refresh Issue](#assignment-2d-fix-refresh-issue)
    - [Assignment 2e: Photo Evidence](#assignment-2e-photo-evidence)
  - [End of Assignment](#end-of-assignment)

## Assignment Information

This assignment involves developing a small web application that enables reviewers to evaluate the following:

- The candidate's expertise in our technology stack.
- The quality of the code and the organization of the project.
- Intuitive and responsive user interface.

Refer to the `README.md` files located in the `react_frontend` and `fastapi_backend`
directories for instructions to start up the development environment.
Reviewers will be using these commands to test your code
and you may be penalised if the reviewers face difficulties in running your code.

You may reference online/offline resources such as Google and SDK documentation while completing this assignment.
However, all work must be your own; do not copy existing solutions (partial or complete) or use generative AI tools.

Upon completion, upload the code to the provided GitHub repository.

### Scope of Assignment

- Review the existing frontend and backend code, and resolve any issues that may impede progress.
- Complete both set of assignment questions outlined in this README:
  - [Guided Questions](#guided-questions)
  - [Non-Guided Questions](#non-guided-questions)
- Stick to the requirements provided, and focus on polishing existing features,
  or improving code quality rather than implementing additional functionality.

### Technology Stack

- **Frontend**: JavaScript & React
- **Backend**: Python & FastAPI
- **Storage**: Local JSON files
  - This serves as a simulation of storage solutions (e.g. DynamoDB, SQL); a proper database is not required.
  - User inputs (where required) are expected to persist in the JSON files.

---

## Scenario

Check-Clean-Clean Pte Ltd, a government contractor, handles the routine spot-checking of
eateries for hygiene standards in Singapore.

The company is a small and medium-sized enterprise comprised of typical departments such as HR and Finance.
The largest department is the hygiene department, which currently employs 30 spot-checkers,
compared to 1-2 members in other departments. These spot-checkers are part-timers,
and are paid based on the number of eatery inspections they perform.

---

A typical day for a spot-checker begins with receiving their list of assignments.
They start by travelling to the destination,
where they obtain the license number from the eatery to verify the details against a database.
This verification includes ensuring that information such as the eatery's name, location,
and whether it is open-air or enclosed is correct.

The spot-checker then inspects the eatery and collects any evidence needed for the report.
After the inspection,
the spot-checker formulates a report according to the company's standard template.

---

The company has grand plans to digitalize everything, from verifying eatery information to documenting and reporting, and had decided to develop a web application powered by AWS. 

To start the process, the company's IT personnel has decided to create a prototype for verifying eatery information and submitting basic reports.

---

## Guided Questions

### Frontend Overview

1. Create a simple login form for employee ID and password.
2. Create a form to verify eatery details using Eatery License No.

### Backend Overview

1. Implement a login endpoint that verifies employee ID and password hash.
2. Implement an endpoint that returns eateries checked by a given employee ID.

### COMPLETED -> Assignment 1a: Login Feature

![login](screenshots/login.jpeg)

This is the login page accessed via <http://localhost:5173>.
Code segments have been omitted, which prevent the page from loading correctly.

Modify the frontend and backend code such that:

- The login page (as illustrated above), can be displayed.
- User can enter ID and password (see table below) to login.
  Refer to [employees.json](fastapi_backend/spot_checker/fixtures/employees.json) for the authentication information.

| Employee ID | Password     |
|-------------|--------------|
| E0001       | Password@123 |
| E0002       | Password@456 |
| E0003       | Password@789 |
| E0004       | Password@012 |

#### COMPLETED -> Assignment 1ai: Unsuccessful Login

Modify the frontend and backend code such that when login fails, show:
> "Login failed, please try again."

#### COMPLETED -> Assignment 1aii: Successful Login

![login_success](screenshots/login_success.jpeg)

User should see the above page upon successful login.
Code segments have been omitted, which prevent the page from loading correctly.

Modify the frontend and backend code such that the page is displayed correctly.

### COMPLETED -> Assignment 1b: Search Eatery License No. Feature

Modify the frontend code and backend code such that after logging in,
user can enter a license number (in the `Eatery License No.` input)
and search for a Eatery record by clicking `Search License No.`.

Refer to [personalized_eatery_list.json](fastapi_backend/spot_checker/fixtures/personalized_eatery_list.json) for the license number list.

#### COMPLETED -> Assignment 1bi: Unsuccessful Eatery Search

Modify the code such that if the license number is invalid, show:
> "Record not found."

#### COMPLETED -> Assignment 1bii: Successful Eatery Search

![record_found](screenshots/record_found.jpeg)

Upon submission of the license number, user expects to see the eatery information.
Modify the code such that when a user submits a valid license number, the eatery information is displayed below the button.
For now, the information can be presented in JSON format.

## Non-Guided Questions

For the following assignments, please exercise initiative and creativity
to ensure application is user-friendly and logical for the users to perform their work.

### COMPLETED -> Assignment 2a: Display Eatery’s Information Neatly

After a user enters a valid license number, the retrieved information is currently displayed as a JSON.
Spot-checkers have provided feedback that this presentation is not readable.

They request that the information be displayed neatly on the page.

---

### COMPLETED -> Assignment 2b: Note Submission

Spot-checkers have no means to directly input their on-site observations,
and have to document their observations separately.

They have requested a feature for inputting and saving notes.
Additionally, they have suggested that it would be
beneficial to have access to previous checks and observations records.

---

### Assignment 2c: Types of Offences

The authority is requesting spot-checkers to submit types of offences along with a
short description of the offence.

An eatery can commit one or more of the following offences:

- Pests (e.g., cockroaches, ants, rodents, etc.)
- Mishandling of food (e.g., mixing handling of raw food and cooked food)
- Personal hygiene of individuals (e.g., not wearing gloves or masks)
- Others

---

### COMPLETED -> Assignment 2d: Fix Refresh Issue

Users have reported that they are required to log in again if they accidentally refresh the page.

They have requested that the user session persists even after a page refresh.

---

### Assignment 2e: Photo Evidence

The authority has been experiencing a high number of false-positive cases when
dispatching officers to conduct official checks on eateries flagged by spot-checker
findings.

Therefore, the authority is requesting that photo evidence are required to be submitted
along with spot-checker findings.

---

## End of Assignment
