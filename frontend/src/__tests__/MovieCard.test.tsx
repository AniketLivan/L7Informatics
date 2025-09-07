import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import MovieCard from '../components/MovieCard';
import type { MovieSummary } from '../types';

const mockMovie: MovieSummary = {
  id: 1,
  title: 'Test Movie',
  release_year: 2023,
  rating: 8.5,
  poster_url: 'https://example.com/poster.jpg',
  director: {
    id: 1,
    name: 'Test Director',
    nationality: 'American'
  },
  genres: [
    { id: 1, name: 'Action' },
    { id: 2, name: 'Drama' }
  ]
};

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('MovieCard', () => {
  it('renders movie information correctly', () => {
    renderWithRouter(<MovieCard movie={mockMovie} />);
    
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('2023')).toBeInTheDocument();
    expect(screen.getByText('8.5')).toBeInTheDocument();
    expect(screen.getByText('Dir: Test Director')).toBeInTheDocument();
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Drama')).toBeInTheDocument();
  });

  it('renders placeholder when no poster image', () => {
    const movieWithoutPoster = { ...mockMovie, poster_url: undefined };
    renderWithRouter(<MovieCard movie={movieWithoutPoster} />);
    
    expect(screen.getByText('No Image')).toBeInTheDocument();
  });

  it('limits genres display to 3', () => {
    const movieWithManyGenres = {
      ...mockMovie,
      genres: [
        { id: 1, name: 'Action' },
        { id: 2, name: 'Drama' },
        { id: 3, name: 'Comedy' },
        { id: 4, name: 'Romance' }
      ]
    };
    
    renderWithRouter(<MovieCard movie={movieWithManyGenres} />);
    
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Drama')).toBeInTheDocument();
    expect(screen.getByText('Comedy')).toBeInTheDocument();
    expect(screen.queryByText('Romance')).not.toBeInTheDocument();
  });
});