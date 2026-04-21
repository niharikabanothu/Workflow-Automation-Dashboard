# Workflow Automation Dashboard

A full-stack internal tool to create, schedule, monitor, and manage automation jobs — built with Next.js, FastAPI, PostgreSQL, and Docker.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React, TypeScript, Tailwind CSS, shadcn/ui |
| Backend | FastAPI, SQLAlchemy ORM, Pydantic v2 |
| Database | PostgreSQL |
| DevOps | Docker Compose, GitHub Actions CI/CD |
| Testing | pytest (backend), Vitest (frontend) |

## Features

- Create, update, delete, and trigger automation jobs
- Real-time job run status monitoring via polling
- Job run history with logs per run
- Fully typed REST API (FastAPI auto-docs at `/docs`)
- Modular backend with SQLAlchemy ORM models
- Dockerized — runs with a single command
- CI pipeline via GitHub Actions

## Project Structure

```
project1-workflow-dashboard/
├── backend/
│   ├── app/
│   │   ├── api/          # FastAPI route handlers
│   │   ├── models/       # SQLAlchemy ORM models
│   │   ├── schemas/      # Pydantic request/response schemas
│   │   └── core/         # DB session, config
│   ├── tests/            # pytest test suite
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/          # Next.js App Router pages
│   │   ├── components/   # React components (shadcn/ui + custom)
│   │   ├── lib/          # API client, utilities
│   │   └── types/        # TypeScript interfaces
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local frontend dev)
- Python 3.11+ (for local backend dev)

### Run with Docker (recommended)

```bash
git clone https://github.com/YOUR_USERNAME/workflow-dashboard
cd workflow-dashboard
cp .env.example .env
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Local Development

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | List all jobs |
| POST | `/api/jobs` | Create a new job |
| GET | `/api/jobs/{id}` | Get job details |
| PUT | `/api/jobs/{id}` | Update a job |
| DELETE | `/api/jobs/{id}` | Delete a job |
| POST | `/api/jobs/{id}/trigger` | Trigger a job run |
| GET | `/api/jobs/{id}/runs` | Get run history for a job |
| GET | `/api/runs/{id}` | Get a specific run + logs |

## Running Tests

```bash
# Backend
cd backend && pytest

# Frontend
cd frontend && npm run test
```
