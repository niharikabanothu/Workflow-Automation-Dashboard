from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.api import jobs, runs
import app.models.job  # noqa: F401 — ensure models are registered

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Workflow Automation Dashboard API",
    description="API for managing automation jobs and runs",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(jobs.router)
app.include_router(runs.router)


@app.get("/health")
def health():
    return {"status": "ok"}
