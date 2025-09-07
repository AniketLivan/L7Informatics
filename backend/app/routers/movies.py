from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import Movie, Actor, Director, Genre
from app.schemas import Movie as MovieSchema, MovieSummary, MovieCreate
from sqlalchemy import and_, or_

router = APIRouter()

@router.get("/", response_model=List[MovieSummary])
def get_movies(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    genre: Optional[str] = Query(None, description="Filter by genre name"),
    director: Optional[str] = Query(None, description="Filter by director name"),
    actor: Optional[str] = Query(None, description="Filter by actor name"),
    release_year: Optional[int] = Query(None, description="Filter by release year"),
    min_rating: Optional[float] = Query(None, ge=0, le=10, description="Minimum rating"),
    search: Optional[str] = Query(None, description="Search in movie titles"),
    db: Session = Depends(get_db)
):
    query = db.query(Movie)
    
    if genre:
        query = query.join(Movie.genres).filter(Genre.name.ilike(f"%{genre}%"))
    
    if director:
        query = query.join(Movie.director).filter(Director.name.ilike(f"%{director}%"))
    
    if actor:
        query = query.join(Movie.actors).filter(Actor.name.ilike(f"%{actor}%"))
    
    if release_year:
        query = query.filter(Movie.release_year == release_year)
    
    if min_rating:
        query = query.filter(Movie.rating >= min_rating)
    
    if search:
        query = query.filter(Movie.title.ilike(f"%{search}%"))
    
    movies = query.offset(skip).limit(limit).all()
    return movies

@router.get("/{movie_id}", response_model=MovieSchema)
def get_movie(movie_id: int, db: Session = Depends(get_db)):
    movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if movie is None:
        raise HTTPException(status_code=404, detail="Movie not found")
    return movie

@router.post("/", response_model=MovieSchema)
def create_movie(movie: MovieCreate, db: Session = Depends(get_db)):
    director = db.query(Director).filter(Director.id == movie.director_id).first()
    if not director:
        raise HTTPException(status_code=400, detail="Director not found")
    
    db_movie = Movie(**movie.model_dump(exclude={"genre_ids", "actor_ids"}))
    
    if movie.genre_ids:
        genres = db.query(Genre).filter(Genre.id.in_(movie.genre_ids)).all()
        db_movie.genres = genres
    
    if movie.actor_ids:
        actors = db.query(Actor).filter(Actor.id.in_(movie.actor_ids)).all()
        db_movie.actors = actors
    
    db.add(db_movie)
    db.commit()
    db.refresh(db_movie)
    return db_movie

@router.put("/{movie_id}", response_model=MovieSchema)
def update_movie(movie_id: int, movie: MovieCreate, db: Session = Depends(get_db)):
    db_movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if db_movie is None:
        raise HTTPException(status_code=404, detail="Movie not found")
    
    director = db.query(Director).filter(Director.id == movie.director_id).first()
    if not director:
        raise HTTPException(status_code=400, detail="Director not found")
    
    for key, value in movie.model_dump(exclude={"genre_ids", "actor_ids"}).items():
        setattr(db_movie, key, value)
    
    if movie.genre_ids:
        genres = db.query(Genre).filter(Genre.id.in_(movie.genre_ids)).all()
        db_movie.genres = genres
    
    if movie.actor_ids:
        actors = db.query(Actor).filter(Actor.id.in_(movie.actor_ids)).all()
        db_movie.actors = actors
    
    db.commit()
    db.refresh(db_movie)
    return db_movie

@router.delete("/{movie_id}")
def delete_movie(movie_id: int, db: Session = Depends(get_db)):
    db_movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if db_movie is None:
        raise HTTPException(status_code=404, detail="Movie not found")
    
    db.delete(db_movie)
    db.commit()
    return {"message": "Movie deleted successfully"}