from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import init_db
from app.routers import movies, actors, directors, genres

app = FastAPI(
    title="Movie Explorer API",
    description="A comprehensive API for exploring movies, actors, directors, and genres",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(movies.router, prefix="/api/movies", tags=["movies"])
app.include_router(actors.router, prefix="/api/actors", tags=["actors"])
app.include_router(directors.router, prefix="/api/directors", tags=["directors"])
app.include_router(genres.router, prefix="/api/genres", tags=["genres"])

@app.on_event("startup")
async def startup_event():
    await init_db()

@app.get("/")
async def root():
    return {"message": "Movie Explorer API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}