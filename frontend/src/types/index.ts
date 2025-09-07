export interface Genre {
  id: number;
  name: string;
  description?: string;
}

export interface Director {
  id: number;
  name: string;
  birth_date?: string;
  nationality?: string;
  bio?: string;
  photo_url?: string;
}

export interface Actor {
  id: number;
  name: string;
  birth_date?: string;
  nationality?: string;
  bio?: string;
  photo_url?: string;
}

export interface MovieSummary {
  id: number;
  title: string;
  release_year: number;
  rating?: number;
  poster_url?: string;
  director: Director;
  genres: Genre[];
}

export interface Movie extends MovieSummary {
  description?: string;
  duration_minutes?: number;
  actors: Actor[];
}

export interface ActorWithMovies extends Actor {
  movies: MovieSummary[];
}

export interface DirectorWithMovies extends Director {
  movies: MovieSummary[];
}

export interface GenreWithMovies extends Genre {
  movies: MovieSummary[];
}

export interface MovieFilters {
  genre?: string;
  director?: string;
  actor?: string;
  release_year?: number;
  min_rating?: number;
  search?: string;
}