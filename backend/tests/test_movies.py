import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.database import get_db, Base
from app.models import Movie, Actor, Director, Genre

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
    
    genre = Genre(name="Action", description="Action movies")
    director = Director(name="Test Director", nationality="American")
    actor = Actor(name="Test Actor", nationality="American")
    
    db.add(genre)
    db.add(director)
    db.add(actor)
    db.commit()
    db.refresh(genre)
    db.refresh(director)
    db.refresh(actor)
    
    movie = Movie(
        title="Test Movie",
        release_year=2023,
        description="A test movie",
        rating=8.5,
        duration_minutes=120,
        director_id=director.id
    )
    movie.genres.append(genre)
    movie.actors.append(actor)
    
    db.add(movie)
    db.commit()
    db.refresh(movie)
    
    yield db
    
    db.query(Movie).delete()
    db.query(Actor).delete()
    db.query(Director).delete()
    db.query(Genre).delete()
    db.commit()
    db.close()

def test_get_movies(test_db):
    response = client.get("/api/movies/")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == "Test Movie"

def test_get_movie_by_id(test_db):
    response = client.get("/api/movies/1")
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test Movie"
    assert data["rating"] == 8.5

def test_get_nonexistent_movie():
    response = client.get("/api/movies/9999")
    assert response.status_code == 404

def test_filter_movies_by_genre(test_db):
    response = client.get("/api/movies/?genre=Action")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1

def test_filter_movies_by_director(test_db):
    response = client.get("/api/movies/?director=Test Director")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1

def test_filter_movies_by_release_year(test_db):
    response = client.get("/api/movies/?release_year=2023")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1

def test_search_movies(test_db):
    response = client.get("/api/movies/?search=Test")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1