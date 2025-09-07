from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import Director
from app.schemas import Director as DirectorSchema, DirectorWithMovies, DirectorCreate

router = APIRouter()

@router.get("/", response_model=List[DirectorSchema])
def get_directors(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    search: Optional[str] = Query(None, description="Search in director names"),
    nationality: Optional[str] = Query(None, description="Filter by nationality"),
    db: Session = Depends(get_db)
):
    query = db.query(Director)
    
    if search:
        query = query.filter(Director.name.ilike(f"%{search}%"))
    
    if nationality:
        query = query.filter(Director.nationality.ilike(f"%{nationality}%"))
    
    directors = query.offset(skip).limit(limit).all()
    return directors

@router.get("/{director_id}", response_model=DirectorWithMovies)
def get_director(director_id: int, db: Session = Depends(get_db)):
    director = db.query(Director).filter(Director.id == director_id).first()
    if director is None:
        raise HTTPException(status_code=404, detail="Director not found")
    return director

@router.post("/", response_model=DirectorSchema)
def create_director(director: DirectorCreate, db: Session = Depends(get_db)):
    db_director = Director(**director.model_dump())
    db.add(db_director)
    db.commit()
    db.refresh(db_director)
    return db_director

@router.put("/{director_id}", response_model=DirectorSchema)
def update_director(director_id: int, director: DirectorCreate, db: Session = Depends(get_db)):
    db_director = db.query(Director).filter(Director.id == director_id).first()
    if db_director is None:
        raise HTTPException(status_code=404, detail="Director not found")
    
    for key, value in director.model_dump().items():
        setattr(db_director, key, value)
    
    db.commit()
    db.refresh(db_director)
    return db_director

@router.delete("/{director_id}")
def delete_director(director_id: int, db: Session = Depends(get_db)):
    db_director = db.query(Director).filter(Director.id == director_id).first()
    if db_director is None:
        raise HTTPException(status_code=404, detail="Director not found")
    
    db.delete(db_director)
    db.commit()
    return {"message": "Director deleted successfully"}