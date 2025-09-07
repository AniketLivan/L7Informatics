import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin, Heart, HeartOff } from 'lucide-react';
import type { DirectorWithMovies } from '../types';
import { directorApi } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieCard from '../components/MovieCard';
import type { FavoriteItem } from '../App';

interface DirectorDetailPageProps {
  onAddToFavorites: (item: FavoriteItem) => void;
  onRemoveFromFavorites: (id: number, type: string) => void;
  isFavorite: (id: number, type: string) => boolean;
}

const DirectorDetailPage = ({ onAddToFavorites, onRemoveFromFavorites, isFavorite }: DirectorDetailPageProps) => {
  const { id } = useParams<{ id: string }>();
  const [director, setDirector] = useState<DirectorWithMovies | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDirector = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        setError(null);
        const directorData = await directorApi.getDirector(parseInt(id));
        setDirector(directorData);
      } catch (err) {
        setError('Failed to load director details. Please try again later.');
        console.error('Error loading director:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDirector();
  }, [id]);

  const handleFavoriteToggle = () => {
    if (!director) return;

    if (isFavorite(director.id, 'director')) {
      onRemoveFromFavorites(director.id, 'director');
    } else {
      onAddToFavorites({
        id: director.id,
        type: 'director',
        title: director.name,
        subtitle: director.nationality || 'Director'
      });
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error || !director) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error || 'Director not found'}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <div className="md:flex">
          <div className="md:w-1/4">
            {director.photo_url ? (
              <img
                src={director.photo_url}
                alt={director.name}
                className="w-full h-64 md:h-full object-cover"
              />
            ) : (
              <div className="w-full h-64 md:h-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-500">No Photo</span>
              </div>
            )}
          </div>
          
          <div className="md:w-3/4 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{director.name}</h1>
                <div className="flex items-center space-x-4 text-gray-600 mb-4">
                  {director.birth_date && (
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-5 w-5" />
                      <span>{new Date(director.birth_date).toLocaleDateString()}</span>
                    </div>
                  )}
                  {director.nationality && (
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-5 w-5" />
                      <span>{director.nationality}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <button
                onClick={handleFavoriteToggle}
                className={`p-2 rounded-full transition-colors duration-200 ${
                  isFavorite(director.id, 'director')
                    ? 'text-red-500 hover:text-red-600'
                    : 'text-gray-400 hover:text-red-500'
                }`}
              >
                {isFavorite(director.id, 'director') ? (
                  <Heart className="h-6 w-6 fill-current" />
                ) : (
                  <HeartOff className="h-6 w-6" />
                )}
              </button>
            </div>
            
            {director.bio && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Biography</h3>
                <p className="text-gray-700 leading-relaxed">{director.bio}</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Movies</h2>
        {director.movies.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500">No movies found for this director.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {director.movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DirectorDetailPage;