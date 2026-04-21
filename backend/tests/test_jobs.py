import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.core.database import Base, get_db

TEST_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(autouse=True)
def setup_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_create_job():
    payload = {
        "name": "Test Job",
        "command": "echo hello",
        "description": "A test job",
        "schedule": "0 * * * *",
        "status": "active",
    }
    response = client.post("/api/jobs/", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "Test Job"
    assert data["command"] == "echo hello"
    assert "id" in data


def test_list_jobs():
    client.post("/api/jobs/", json={"name": "Job A", "command": "echo a"})
    client.post("/api/jobs/", json={"name": "Job B", "command": "echo b"})
    response = client.get("/api/jobs/")
    assert response.status_code == 200
    assert len(response.json()) == 2


def test_get_job():
    res = client.post("/api/jobs/", json={"name": "Job X", "command": "echo x"})
    job_id = res.json()["id"]
    response = client.get(f"/api/jobs/{job_id}")
    assert response.status_code == 200
    assert response.json()["id"] == job_id


def test_update_job():
    res = client.post("/api/jobs/", json={"name": "Old Name", "command": "echo old"})
    job_id = res.json()["id"]
    response = client.put(f"/api/jobs/{job_id}", json={"name": "New Name"})
    assert response.status_code == 200
    assert response.json()["name"] == "New Name"


def test_delete_job():
    res = client.post("/api/jobs/", json={"name": "To Delete", "command": "echo del"})
    job_id = res.json()["id"]
    response = client.delete(f"/api/jobs/{job_id}")
    assert response.status_code == 204
    assert client.get(f"/api/jobs/{job_id}").status_code == 404


def test_trigger_job():
    res = client.post("/api/jobs/", json={"name": "Echo Job", "command": "echo workflow"})
    job_id = res.json()["id"]
    response = client.post(f"/api/jobs/{job_id}/trigger")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert "workflow" in data["logs"]


def test_get_job_runs():
    res = client.post("/api/jobs/", json={"name": "Run Job", "command": "echo run"})
    job_id = res.json()["id"]
    client.post(f"/api/jobs/{job_id}/trigger")
    response = client.get(f"/api/jobs/{job_id}/runs")
    assert response.status_code == 200
    assert len(response.json()) >= 1


def test_get_run():
    res = client.post("/api/jobs/", json={"name": "Single Run", "command": "echo single"})
    job_id = res.json()["id"]
    run_res = client.post(f"/api/jobs/{job_id}/trigger")
    run_id = run_res.json()["id"]
    response = client.get(f"/api/runs/{run_id}")
    assert response.status_code == 200
    assert response.json()["id"] == run_id
