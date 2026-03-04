# Running the Development Environment

## Prerequisites

Ensure you have the following installed:

- [Python](https://www.python.org/)
- [Poetry](https://python-poetry.org/docs/)

## Install Dependencies

```zsh
poetry install
```

## Running the Application

```zsh
poetry run uvicorn main:app --reload
```

## Swagger UI

FastAPI automatically generates interactive API documentation using Swagger UI, and it can be used to test API endpoints. To access it, go to <http://localhost:8000/docs>. More information can be found at [FastAPI](https://fastapi.tiangolo.com/#interactive-api-docs-upgrade).
