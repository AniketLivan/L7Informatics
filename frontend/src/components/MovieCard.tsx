import { Link } from 'react-router-dom';
import { Star, Calendar } from 'lucide-react';
import type { MovieSummary } from '../types';

interface MovieCardProps {
  movie: MovieSummary;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-w-2 aspect-h-3 bg-gray-200">
        {movie.poster_url ? (
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-64 object-cover"
          />
        ) : (
          <div className="w-full h-64 bg-gray-300 flex items-center justify-center">
            <span className="text-gray-500">No Image</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2">
          <Link 
            to={`/movie/${movie.id}`} 
            className="hover:text-blue-600 transition-colors duration-200"
          >
            {movie.title}
          </Link>
        </h3>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{movie.release_year}</span>
          </div>
          {movie.rating && (
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-current text-yellow-400" />
              <span>{movie.rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        
        <p className="text-sm text-gray-600 mb-2">
          <Link 
            to={`/director/${movie.director.id}`}
            className="hover:text-blue-600 transition-colors duration-200"
          >
            Dir: {movie.director.name}
          </Link>
        </p>
        
        <div className="flex flex-wrap gap-1">
          {movie.genres.slice(0, 3).map((genre) => (
            <span
              key={genre.id}
              className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
            >
              {genre.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;