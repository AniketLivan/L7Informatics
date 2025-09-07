from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import Genre
from app.schemas import Genre as GenreSchema, GenreWithMovies, GenreCreate

router = APIRouter()

@router.get("/", response_model=List[GenreSchema])
def get_genres(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    search: Optional[str] = Query(None, description="Search in genre names"),
    db: Session = Depends(get_db)
):
    query = db.query(Genre)
    
    if search:
        query = query.filter(Genre.name.ilike(f"%{search}%"))
    
    genres = query.offset(skip).limit(limit).all()
    return genres

@router.get("/{genre_id}", response_model=GenreWithMovies)
def get_genre(genre_id: int, db: Session = Depends(get_db)):
    genre = db.query(Genre).filter(Genre.id == genre_id).first()
    if genre is None:
        raise HTTPException(status_code=404, detail="Genre not found")
    return genre

@router.post("/", response_model=GenreSchema)
def create_genre(genre: GenreCreate, db: Session = Depends(get_db)):
    db_genre = Genre(**genre.model_dump())
    db.add(db_genre)
    db.commit()
    db.refresh(db_genre)
    return db_genre

@router.put("/{genre_id}", response_model=GenreSchema)
def update_genre(genre_id: int, genre: GenreCreate, db: Session = Depends(get_db)):
    db_genre = db.query(Genre).filter(Genre.id == genre_id).first()
    if db_genre is None:
        raise HTTPException(status_code=404, detail="Genre not found")
    
    for key, value in genre.model_dump().items():
        setattr(db_genre, key, value)
    
    db.commit()
    db.refresh(db_genre)
    return db_genre

@router.delete("/{genre_id}")
def delete_genre(genre_id: int, db: Session = Depends(get_db)):
    db_genre = db.query(Genre).filter(Genre.id == genre_id).first()
    if db_genre is None:
        raise HTTPException(status_code=404, detail="Genre not found")
    
    db.delete(db_genre)
    db.commit()
    return {"message": "Genre deleted successfully"}