from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import Actor, Genre
from app.schemas import Actor as ActorSchema, ActorWithMovies, ActorCreate

router = APIRouter()

@router.get("/", response_model=List[ActorSchema])
def get_actors(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    search: Optional[str] = Query(None, description="Search in actor names"),
    nationality: Optional[str] = Query(None, description="Filter by nationality"),
    db: Session = Depends(get_db)
):
    query = db.query(Actor)
    
    if search:
        query = query.filter(Actor.name.ilike(f"%{search}%"))
    
    if nationality:
        query = query.filter(Actor.nationality.ilike(f"%{nationality}%"))
    
    actors = query.offset(skip).limit(limit).all()
    return actors

@router.get("/{actor_id}", response_model=ActorWithMovies)
def get_actor(actor_id: int, db: Session = Depends(get_db)):
    actor = db.query(Actor).filter(Actor.id == actor_id).first()
    if actor is None:
        raise HTTPException(status_code=404, detail="Actor not found")
    return actor

@router.get("/by-genre/{genre_name}", response_model=List[ActorSchema])
def get_actors_by_genre(
    genre_name: str,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db)
):
    actors = (
        db.query(Actor)
        .join(Actor.movies)
        .join(Actor.movies.genres)
        .filter(Genre.name.ilike(f"%{genre_name}%"))
        .distinct()
        .offset(skip)
        .limit(limit)
        .all()
    )
    return actors

@router.post("/", response_model=ActorSchema)
def create_actor(actor: ActorCreate, db: Session = Depends(get_db)):
    db_actor = Actor(**actor.model_dump())
    db.add(db_actor)
    db.commit()
    db.refresh(db_actor)
    return db_actor

@router.put("/{actor_id}", response_model=ActorSchema)
def update_actor(actor_id: int, actor: ActorCreate, db: Session = Depends(get_db)):
    db_actor = db.query(Actor).filter(Actor.id == actor_id).first()
    if db_actor is None:
        raise HTTPException(status_code=404, detail="Actor not found")
    
    for key, value in actor.model_dump().items():
        setattr(db_actor, key, value)
    
    db.commit()
    db.refresh(db_actor)
    return db_actor

@router.delete("/{actor_id}")
def delete_actor(actor_id: int, db: Session = Depends(get_db)):
    db_actor = db.query(Actor).filter(Actor.id == actor_id).first()
    if db_actor is None:
        raise HTTPException(status_code=404, detail="Actor not found")
    
    db.delete(db_actor)
    db.commit()
    return {"message": "Actor deleted successfully"}