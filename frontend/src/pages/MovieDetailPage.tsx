import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Calendar, Clock, Heart, HeartOff } from 'lucide-react';
import type { Movie } from '../types';
import { movieApi } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import type { FavoriteItem } from '../App';

interface MovieDetailPageProps {
  onAddToFavorites: (item: FavoriteItem) => void;
  onRemoveFromFavorites: (id: number, type: string) => void;
  isFavorite: (id: number, type: string) => boolean;
}

const MovieDetailPage = ({ onAddToFavorites, onRemoveFromFavorites, isFavorite }: MovieDetailPageProps) => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovie = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        setError(null);
        const movieData = await movieApi.getMovie(parseInt(id));
        setMovie(movieData);
      } catch (err) {
        setError('Failed to load movie details. Please try again later.');
        console.error('Error loading movie:', err);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  const handleFavoriteToggle = () => {
    if (!movie) return;

    if (isFavorite(movie.id, 'movie')) {
      onRemoveFromFavorites(movie.id, 'movie');
    } else {
      onAddToFavorites({
        id: movie.id,
        type: 'movie',
        title: movie.title,
        subtitle: `${movie.release_year} • ${movie.director.name}`
      });
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error || !movie) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error || 'Movie not found'}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            {movie.poster_url ? (
              <img
                src={movie.poster_url}
                alt={movie.title}
                className="w-full h-96 md:h-full object-cover"
              />
            ) : (
              <div className="w-full h-96 md:h-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-500">No Image</span>
              </div>
            )}
          </div>
          
          <div className="md:w-2/3 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{movie.title}</h1>
                <div className="flex items-center space-x-4 text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-5 w-5" />
                    <span>{movie.release_year}</span>
                  </div>
                  {movie.duration_minutes && (
                    <div className="flex items-center space-x-1">
                      <Clock className="h-5 w-5" />
                      <span>{Math.floor(movie.duration_minutes / 60)}h {movie.duration_minutes % 60}m</span>
                    </div>
                  )}
                  {movie.rating && (
                    <div className="flex items-center space-x-1">
                      <Star className="h-5 w-5 fill-current text-yellow-400" />
                      <span>{movie.rating.toFixed(1)}/10</span>
                    </div>
                  )}
                </div>
              </div>
              
              <button
                onClick={handleFavoriteToggle}
                className={`p-2 rounded-full transition-colors duration-200 ${
                  isFavorite(movie.id, 'movie')
                    ? 'text-red-500 hover:text-red-600'
                    : 'text-gray-400 hover:text-red-500'
                }`}
              >
                {isFavorite(movie.id, 'movie') ? (
                  <Heart className="h-6 w-6 fill-current" />
                ) : (
                  <HeartOff className="h-6 w-6" />
                )}
              </button>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
            
            {movie.description && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Plot</h3>
                <p className="text-gray-700 leading-relaxed">{movie.description}</p>
              </div>
            )}
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Director</h3>
              <Link
                to={`/director/${movie.director.id}`}
                className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
              >
                {movie.director.name}
              </Link>
            </div>
            
            {movie.actors.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.actors.map((actor) => (
                    <Link
                      key={actor.id}
                      to={`/actor/${actor.id}`}
                      className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm transition-colors duration-200"
                    >
                      {actor.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;