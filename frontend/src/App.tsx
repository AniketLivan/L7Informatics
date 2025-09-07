import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import ActorDetailPage from './pages/ActorDetailPage';
import DirectorDetailPage from './pages/DirectorDetailPage';
import FavoritesPage from './pages/FavoritesPage';

export interface FavoriteItem {
  id: number;
  type: 'movie' | 'actor' | 'director';
  title: string;
  subtitle?: string;
}

function App() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('movieExplorerFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const addToFavorites = (item: FavoriteItem) => {
    const newFavorites = [...favorites, item];
    setFavorites(newFavorites);
    localStorage.setItem('movieExplorerFavorites', JSON.stringify(newFavorites));
  };

  const removeFromFavorites = (id: number, type: string) => {
    const newFavorites = favorites.filter(fav => !(fav.id === id && fav.type === type));
    setFavorites(newFavorites);
    localStorage.setItem('movieExplorerFavorites', JSON.stringify(newFavorites));
  };

  const isFavorite = (id: number, type: string) => {
    return favorites.some(fav => fav.id === id && fav.type === type);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route 
              path="/movie/:id" 
              element={
                <MovieDetailPage 
                  onAddToFavorites={addToFavorites}
                  onRemoveFromFavorites={removeFromFavorites}
                  isFavorite={isFavorite}
                />
              } 
            />
            <Route 
              path="/actor/:id" 
              element={
                <ActorDetailPage 
                  onAddToFavorites={addToFavorites}
                  onRemoveFromFavorites={removeFromFavorites}
                  isFavorite={isFavorite}
                />
              } 
            />
            <Route 
              path="/director/:id" 
              element={
                <DirectorDetailPage 
                  onAddToFavorites={addToFavorites}
                  onRemoveFromFavorites={removeFromFavorites}
                  isFavorite={isFavorite}
                />
              } 
            />
            <Route 
              path="/favorites" 
              element={
                <FavoritesPage 
                  favorites={favorites}
                  onRemoveFromFavorites={removeFromFavorites}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
