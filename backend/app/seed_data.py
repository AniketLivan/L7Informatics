from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Movie, Actor, Director, Genre
from datetime import date

def seed_database():
    db: Session = SessionLocal()
    
    try:
        if db.query(Genre).count() > 0:
            print("Database already seeded")
            return
        
        genres = [
            Genre(name="Action", description="High-energy films with exciting sequences"),
            Genre(name="Drama", description="Character-driven stories with emotional depth"),
            Genre(name="Comedy", description="Humorous and entertaining films"),
            Genre(name="Science Fiction", description="Futuristic and speculative fiction"),
            Genre(name="Horror", description="Scary and suspenseful films"),
            Genre(name="Romance", description="Love stories and romantic themes"),
            Genre(name="Thriller", description="Suspenseful and tension-filled narratives"),
            Genre(name="Fantasy", description="Magical and supernatural elements"),
            Genre(name="Crime", description="Criminal activities and investigations"),
            Genre(name="Adventure", description="Exciting journeys and quests")
        ]
        
        for genre in genres:
            db.add(genre)
        db.commit()
        
        directors = [
            Director(name="Christopher Nolan", birth_date=date(1970, 7, 30), nationality="British", 
                    bio="Known for complex narratives and innovative filming techniques"),
            Director(name="Steven Spielberg", birth_date=date(1946, 12, 18), nationality="American",
                    bio="Legendary filmmaker with a career spanning over five decades"),
            Director(name="Quentin Tarantino", birth_date=date(1963, 3, 27), nationality="American",
                    bio="Known for nonlinear storylines and pop culture references"),
            Director(name="Martin Scorsese", birth_date=date(1942, 11, 17), nationality="American",
                    bio="Master of crime dramas and character studies"),
            Director(name="Denis Villeneuve", birth_date=date(1967, 10, 3), nationality="Canadian",
                    bio="Acclaimed for visually stunning science fiction films")
        ]
        
        for director in directors:
            db.add(director)
        db.commit()
        
        actors = [
            Actor(name="Leonardo DiCaprio", birth_date=date(1974, 11, 11), nationality="American",
                  bio="Academy Award-winning actor known for diverse roles"),
            Actor(name="Margot Robbie", birth_date=date(1990, 7, 2), nationality="Australian",
                  bio="Versatile actress known for both dramatic and comedic roles"),
            Actor(name="Robert Downey Jr.", birth_date=date(1965, 4, 4), nationality="American",
                  bio="Iconic actor famous for playing Iron Man in the MCU"),
            Actor(name="Scarlett Johansson", birth_date=date(1984, 11, 22), nationality="American",
                  bio="Acclaimed actress with roles in both indie and blockbuster films"),
            Actor(name="Ryan Gosling", birth_date=date(1980, 11, 12), nationality="Canadian",
                  bio="Known for intense performances in dramatic roles"),
            Actor(name="Emma Stone", birth_date=date(1988, 11, 6), nationality="American",
                  bio="Academy Award-winning actress with comedic and dramatic range"),
            Actor(name="Christian Bale", birth_date=date(1974, 1, 30), nationality="British",
                  bio="Method actor known for physical transformations"),
            Actor(name="Amy Adams", birth_date=date(1974, 8, 20), nationality="American",
                  bio="Multiple Oscar-nominated actress known for versatile performances")
        ]
        
        for actor in actors:
            db.add(actor)
        db.commit()
        
        movies_data = [
            {
                "title": "Inception",
                "release_year": 2010,
                "description": "A thief who steals corporate secrets through dream-sharing technology",
                "rating": 8.8,
                "duration_minutes": 148,
                "director_id": 1,
                "genre_names": ["Science Fiction", "Action", "Thriller"],
                "actor_names": ["Leonardo DiCaprio"]
            },
            {
                "title": "The Dark Knight",
                "release_year": 2008,
                "description": "Batman faces the Joker in this acclaimed superhero film",
                "rating": 9.0,
                "duration_minutes": 152,
                "director_id": 1,
                "genre_names": ["Action", "Crime", "Drama"],
                "actor_names": ["Christian Bale"]
            },
            {
                "title": "Pulp Fiction",
                "release_year": 1994,
                "description": "Interconnected stories of crime in Los Angeles",
                "rating": 8.9,
                "duration_minutes": 154,
                "director_id": 3,
                "genre_names": ["Crime", "Drama"],
                "actor_names": []
            },
            {
                "title": "Goodfellas",
                "release_year": 1990,
                "description": "The story of Henry Hill and his life in the mob",
                "rating": 8.7,
                "duration_minutes": 146,
                "director_id": 4,
                "genre_names": ["Crime", "Drama"],
                "actor_names": ["Robert Downey Jr."]
            },
            {
                "title": "Dune",
                "release_year": 2021,
                "description": "A noble family becomes embroiled in a war for control over a desert planet",
                "rating": 8.0,
                "duration_minutes": 155,
                "director_id": 5,
                "genre_names": ["Science Fiction", "Adventure", "Drama"],
                "actor_names": []
            },
            {
                "title": "La La Land",
                "release_year": 2016,
                "description": "A jazz musician and an aspiring actress fall in love in Los Angeles",
                "rating": 8.0,
                "duration_minutes": 128,
                "director_id": 2,
                "genre_names": ["Romance", "Drama", "Comedy"],
                "actor_names": ["Ryan Gosling", "Emma Stone"]
            },
            {
                "title": "The Wolf of Wall Street",
                "release_year": 2013,
                "description": "The story of Jordan Belfort's rise and fall on Wall Street",
                "rating": 8.2,
                "duration_minutes": 180,
                "director_id": 4,
                "genre_names": ["Drama", "Crime", "Comedy"],
                "actor_names": ["Leonardo DiCaprio", "Margot Robbie"]
            },
            {
                "title": "Blade Runner 2049",
                "release_year": 2017,
                "description": "A young blade runner discovers a secret that could plunge society into chaos",
                "rating": 8.0,
                "duration_minutes": 164,
                "director_id": 5,
                "genre_names": ["Science Fiction", "Drama", "Thriller"],
                "actor_names": ["Ryan Gosling"]
            },
            {
                "title": "The Avengers",
                "release_year": 2012,
                "description": "Earth's mightiest heroes must come together to stop an alien invasion",
                "rating": 8.0,
                "duration_minutes": 143,
                "director_id": 2,
                "genre_names": ["Action", "Adventure", "Science Fiction"],
                "actor_names": ["Robert Downey Jr.", "Scarlett Johansson"]
            },
            {
                "title": "Interstellar",
                "release_year": 2014,
                "description": "A team of explorers travel through a wormhole in space",
                "rating": 8.6,
                "duration_minutes": 169,
                "director_id": 1,
                "genre_names": ["Science Fiction", "Drama", "Adventure"],
                "actor_names": ["Christian Bale"]
            }
        ]
        
        for movie_data in movies_data:
            director = db.query(Director).filter(Director.id == movie_data["director_id"]).first()
            
            movie = Movie(
                title=movie_data["title"],
                release_year=movie_data["release_year"],
                description=movie_data["description"],
                rating=movie_data["rating"],
                duration_minutes=movie_data["duration_minutes"],
                director=director
            )
            
            for genre_name in movie_data["genre_names"]:
                genre = db.query(Genre).filter(Genre.name == genre_name).first()
                if genre:
                    movie.genres.append(genre)
            
            for actor_name in movie_data["actor_names"]:
                actor = db.query(Actor).filter(Actor.name == actor_name).first()
                if actor:
                    movie.actors.append(actor)
            
            db.add(movie)
        
        db.commit()
        print("Database seeded successfully!")
        
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()