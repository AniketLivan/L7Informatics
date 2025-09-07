import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.database import get_db, Base
from app.models import Actor

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

@pytest.fixture
def test_db():
    db = TestingSessionLocal()
    
    actor = Actor(
        name="Test Actor",
        nationality="American",
        bio="A test actor"
    )
    
    db.add(actor)
    db.commit()
    db.refresh(actor)
    
    yield db
    
    db.query(Actor).delete()
    db.commit()
    db.close()

def test_get_actors(test_db):
    response = client.get("/api/actors/")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["name"] == "Test Actor"

def test_get_actor_by_id(test_db):
    response = client.get("/api/actors/1")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Test Actor"
    assert data["nationality"] == "American"

def test_get_nonexistent_actor():
    response = client.get("/api/actors/9999")
    assert response.status_code == 404

def test_search_actors(test_db):
    response = client.get("/api/actors/?search=Test")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1