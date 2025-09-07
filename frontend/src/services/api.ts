import axios from 'axios';
import type {
  Movie,
  MovieSummary,
  Actor,
  ActorWithMovies,
  Director,
  DirectorWithMovies,
  Genre,
  GenreWithMovies,
  MovieFilters
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const movieApi = {
  async getMovies(filters?: MovieFilters, skip: number = 0, limit: number = 20): Promise<MovieSummary[]> {
    const params = new URLSearchParams();
    if (skip) params.append('skip', skip.toString());
    if (limit) params.append('limit', limit.toString());
    if (filters?.genre) params.append('genre', filters.genre);
    if (filters?.director) params.append('director', filters.director);
    if (filters?.actor) params.append('actor', filters.actor);
    if (filters?.release_year) params.append('release_year', filters.release_year.toString());
    if (filters?.min_rating) params.append('min_rating', filters.min_rating.toString());
    if (filters?.search) params.append('search', filters.search);

    const response = await api.get(`/movies?${params.toString()}`);
    return response.data;
  },

  async getMovie(id: number): Promise<Movie> {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  },
};

export const actorApi = {
  async getActors(skip: number = 0, limit: number = 20, search?: string): Promise<Actor[]> {
    const params = new URLSearchParams();
    if (skip) params.append('skip', skip.toString());
    if (limit) params.append('limit', limit.toString());
    if (search) params.append('search', search);

    const response = await api.get(`/actors?${params.toString()}`);
    return response.data;
  },

  async getActor(id: number): Promise<ActorWithMovies> {
    const response = await api.get(`/actors/${id}`);
    return response.data;
  },

  async getActorsByGenre(genreName: string): Promise<Actor[]> {
    const response = await api.get(`/actors/by-genre/${genreName}`);
    return response.data;
  },
};

export const directorApi = {
  async getDirectors(skip: number = 0, limit: number = 20, search?: string): Promise<Director[]> {
    const params = new URLSearchParams();
    if (skip) params.append('skip', skip.toString());
    if (limit) params.append('limit', limit.toString());
    if (search) params.append('search', search);

    const response = await api.get(`/directors?${params.toString()}`);
    return response.data;
  },

  async getDirector(id: number): Promise<DirectorWithMovies> {
    const response = await api.get(`/directors/${id}`);
    return response.data;
  },
};

export const genreApi = {
  async getGenres(): Promise<Genre[]> {
    const response = await api.get('/genres');
    return response.data;
  },

  async getGenre(id: number): Promise<GenreWithMovies> {
    const response = await api.get(`/genres/${id}`);
    return response.data;
  },
};

export default api;