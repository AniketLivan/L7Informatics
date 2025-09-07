import { Link } from 'react-router-dom';
import { Trash2, Film, User, Camera, Heart } from 'lucide-react';
import type { FavoriteItem } from '../App';

interface FavoritesPageProps {
  favorites: FavoriteItem[];
  onRemoveFromFavorites: (id: number, type: string) => void;
}

const FavoritesPage = ({ favorites, onRemoveFromFavorites }: FavoritesPageProps) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'movie':
        return <Film className="h-5 w-5" />;
      case 'actor':
        return <User className="h-5 w-5" />;
      case 'director':
        return <Camera className="h-5 w-5" />;
      default:
        return <Heart className="h-5 w-5" />;
    }
  };

  const getPath = (item: FavoriteItem) => {
    return `/${item.type}/${item.id}`;
  };

  if (favorites.length === 0) {
    return (
      <div className="text-center py-12">
        <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">No Favorites Yet</h2>
        <p className="text-gray-600 mb-6">
          Start exploring movies, actors, and directors to add them to your favorites!
        </p>
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          Explore Movies
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Favorites</h1>
        <p className="text-gray-600">
          {favorites.length} item{favorites.length !== 1 ? 's' : ''} in your favorites
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="divide-y divide-gray-200">
          {favorites.map((item) => (
            <div key={`${item.type}-${item.id}`} className="p-4 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-full">
                    {getIcon(item.type)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      <Link
                        to={getPath(item)}
                        className="hover:text-blue-600 transition-colors duration-200"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    {item.subtitle && (
                      <p className="text-sm text-gray-600">{item.subtitle}</p>
                    )}
                    <p className="text-xs text-gray-500 capitalize">{item.type}</p>
                  </div>
                </div>
                
                <button
                  onClick={() => onRemoveFromFavorites(item.id, item.type)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200"
                  title="Remove from favorites"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavoritesPage;