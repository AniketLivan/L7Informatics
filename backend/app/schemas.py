from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import date

class GenreBase(BaseModel):
    name: str
    description: Optional[str] = None

class GenreCreate(GenreBase):
    pass

class Genre(GenreBase):
    id: int
    
    class Config:
        from_attributes = True

class ActorBase(BaseModel):
    name: str
    birth_date: Optional[date] = None
    nationality: Optional[str] = None
    bio: Optional[str] = None
    photo_url: Optional[str] = None

class ActorCreate(ActorBase):
    pass

class Actor(ActorBase):
    id: int
    
    class Config:
        from_attributes = True

class DirectorBase(BaseModel):
    name: str
    birth_date: Optional[date] = None
    nationality: Optional[str] = None
    bio: Optional[str] = None
    photo_url: Optional[str] = None

class DirectorCreate(DirectorBase):
    pass

class Director(DirectorBase):
    id: int
    
    class Config:
        from_attributes = True

class MovieBase(BaseModel):
    title: str
    release_year: int
    description: Optional[str] = None
    rating: Optional[float] = Field(default=0.0, ge=0, le=10)
    duration_minutes: Optional[int] = None
    poster_url: Optional[str] = None
    director_id: int

class MovieCreate(MovieBase):
    genre_ids: List[int] = []
    actor_ids: List[int] = []

class Movie(MovieBase):
    id: int
    director: Director
    genres: List[Genre] = []
    actors: List[Actor] = []
    
    class Config:
        from_attributes = True

class MovieSummary(BaseModel):
    id: int
    title: str
    release_year: int
    rating: Optional[float] = 0.0
    poster_url: Optional[str] = None
    director: Director
    genres: List[Genre] = []
    
    class Config:
        from_attributes = True

class ActorWithMovies(Actor):
    movies: List[MovieSummary] = []

class DirectorWithMovies(Director):
    movies: List[MovieSummary] = []

class GenreWithMovies(Genre):
    movies: List[MovieSummary] = []