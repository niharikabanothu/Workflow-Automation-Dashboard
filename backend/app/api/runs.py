from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.job import JobRun
from app.schemas.job import JobRunResponse

router = APIRouter(prefix="/api/runs", tags=["runs"])


@router.get("/{run_id}", response_model=JobRunResponse)
def get_run(run_id: int, db: Session = Depends(get_db)):
    run = db.query(JobRun).filter(JobRun.id == run_id).first()
    if not run:
        raise HTTPException(status_code=404, detail="Run not found")
    return run
