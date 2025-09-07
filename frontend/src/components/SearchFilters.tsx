import { useState, useEffect, useCallback } from 'react';
import { Search, Filter } from 'lucide-react';
import type { MovieFilters, Genre, Director, Actor } from '../types';
import { genreApi, directorApi, actorApi } from '../services/api';

interface SearchFiltersProps {
  filters: MovieFilters;
  onFiltersChange: (filters: MovieFilters) => void;
}

const SearchFilters = ({ filters, onFiltersChange }: SearchFiltersProps) => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [directors, setDirectors] = useState<Director[]>([]);
  const [actors, setActors] = useState<Actor[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.search || '');

  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const [genresData, directorsData, actorsData] = await Promise.all([
          genreApi.getGenres(),
          directorApi.getDirectors(0, 50),
          actorApi.getActors(0, 50)
        ]);
        
        setGenres(genresData);
        setDirectors(directorsData);
        setActors(actorsData);
      } catch (error) {
        console.error('Failed to load filter options:', error);
      }
    };

    loadFilterOptions();
  }, []);

  // Debounce search input - only trigger when searchValue changes
  useEffect(() => {
    // Skip if searchValue matches current filter (to avoid loops)
    if ((searchValue === '' ? undefined : searchValue) === filters.search) {
      return;
    }

    const timer = setTimeout(() => {
      onFiltersChange({
        ...filters,
        search: searchValue === '' ? undefined : searchValue
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchValue]);

  // Sync search value with external filter changes (but don't trigger loop)
  useEffect(() => {
    const newSearchValue = filters.search || '';
    if (searchValue !== newSearchValue) {
      setSearchValue(newSearchValue);
    }
  }, [filters.search]);

  const handleInputChange = useCallback((field: keyof MovieFilters, value: string | number | undefined) => {
    onFiltersChange({
      ...filters,
      [field]: value === '' ? undefined : value
    });
  }, [filters, onFiltersChange]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search movies..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchValue}
              onChange={handleSearchChange}
            />
          </div>
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
        >
          <Filter className="h-5 w-5" />
          <span>Filters</span>
        </button>
      </div>
      
      {showFilters && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.genre || ''}
              onChange={(e) => handleInputChange('genre', e.target.value)}
            >
              <option value="">All Genres</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.name}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Director</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.director || ''}
              onChange={(e) => handleInputChange('director', e.target.value)}
            >
              <option value="">All Directors</option>
              {directors.map((director) => (
                <option key={director.id} value={director.name}>
                  {director.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Actor</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.actor || ''}
              onChange={(e) => handleInputChange('actor', e.target.value)}
            >
              <option value="">All Actors</option>
              {actors.map((actor) => (
                <option key={actor.id} value={actor.name}>
                  {actor.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Release Year</label>
            <input
              type="number"
              placeholder="e.g. 2020"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filters.release_year || ''}
              onChange={(e) => handleInputChange('release_year', e.target.value ? parseInt(e.target.value) : undefined)}
            />
          </div>
          
          <div className="md:col-span-2 lg:col-span-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Rating: {filters.min_rating || 0}
            </label>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              value={filters.min_rating || 0}
              onChange={(e) => handleInputChange('min_rating', parseFloat(e.target.value))}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;