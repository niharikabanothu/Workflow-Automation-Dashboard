from datetime import datetime
from pydantic import BaseModel
from app.models.job import JobStatus, RunStatus


# --- Job Schemas ---

class JobBase(BaseModel):
    name: str
    description: str | None = None
    command: str
    schedule: str | None = None
    status: JobStatus = JobStatus.active


class JobCreate(JobBase):
    pass


class JobUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    command: str | None = None
    schedule: str | None = None
    status: JobStatus | None = None


class JobResponse(JobBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


# --- Job Run Schemas ---

class JobRunBase(BaseModel):
    status: RunStatus
    logs: str | None = None
    started_at: datetime | None = None
    finished_at: datetime | None = None


class JobRunResponse(JobRunBase):
    id: int
    job_id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class JobWithRuns(JobResponse):
    runs: list[JobRunResponse] = []
