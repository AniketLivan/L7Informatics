# Movie Explorer Platform

A full-stack web application that allows film enthusiasts to explore movies, actors, directors, and genres. Built with FastAPI backend and React TypeScript frontend.

## 🎬 Features

### Core Functionality
- **Browse Movies**: View a comprehensive list of movies with key details (title, release year, genres, director)
- **Advanced Filtering**: Filter movies by genre, director, actor, release year, and minimum rating
- **Search**: Full-text search across movie titles
- **Detailed Views**: Comprehensive movie pages with cast, director, and genre information
- **Actor/Director Profiles**: Dedicated pages showing filmographies and biographical information
- **Favorites System**: Add movies, actors, and directors to favorites using local storage

### Technical Features
- **RESTful API**: Well-documented FastAPI backend with automatic Swagger/OpenAPI documentation
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Type Safety**: Full TypeScript implementation on frontend
- **Database Relationships**: Proper many-to-many relationships between movies, actors, and genres
- **Docker Support**: Containerized application with Docker Compose
- **Testing**: Unit tests for both backend and frontend
- **Linting**: Code quality enforcement with ESLint and Flake8

## 🏗️ Architecture

```
movie-explorer/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── models.py       # SQLAlchemy database models
│   │   ├── schemas.py      # Pydantic schemas
│   │   ├── main.py         # FastAPI app setup
│   │   ├── database.py     # Database configuration
│   │   ├── seed_data.py    # Sample data seeding
│   │   └── routers/        # API route handlers
│   ├── tests/              # Backend tests
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/               # React TypeScript frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route components
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript interfaces
│   │   └── __tests__/      # Frontend tests
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml      # Docker orchestration
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- Docker and Docker Compose (optional)

### Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie-explorer
   ```

2. **Build and run with Docker Compose**
   ```bash
   docker compose up --build
   # Or use the Makefile
   make docker-up
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs
   
   **Note**: The database will be automatically seeded with sample movies, actors, directors, and genres when the backend container starts.

### Option 2: Local Development

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the backend**
   ```bash
   python run.py
   ```

   The backend will be available at http://localhost:8000

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the frontend**
   ```bash
   npm run dev
   ```

   The frontend will be available at http://localhost:5173

## 🧪 Running Tests

### Backend Tests
```bash
cd backend
python -m pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm run test
```

### Test Coverage
```bash
# Backend
cd backend
coverage run -m pytest tests/
coverage report

# Frontend
cd frontend
npm run test -- --coverage
```

## 🔧 API Documentation

The API is fully documented using FastAPI's automatic OpenAPI generation. Once the backend is running, visit:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Key API Endpoints

#### Movies
- `GET /api/movies/` - List movies with optional filters
- `GET /api/movies/{id}` - Get movie details
- `POST /api/movies/` - Create new movie
- `PUT /api/movies/{id}` - Update movie
- `DELETE /api/movies/{id}` - Delete movie

#### Actors
- `GET /api/actors/` - List actors
- `GET /api/actors/{id}` - Get actor with movies
- `GET /api/actors/by-genre/{genre_name}` - Get actors by genre

#### Directors
- `GET /api/directors/` - List directors
- `GET /api/directors/{id}` - Get director with movies

#### Genres
- `GET /api/genres/` - List all genres
- `GET /api/genres/{id}` - Get genre with movies

### Filtering Options

Movies can be filtered using query parameters:
- `genre` - Filter by genre name
- `director` - Filter by director name
- `actor` - Filter by actor name
- `release_year` - Filter by release year
- `min_rating` - Minimum rating threshold
- `search` - Search in movie titles
- `skip` & `limit` - Pagination

## 🎨 Frontend Features

### Components
- **MovieCard**: Displays movie information in a card format
- **SearchFilters**: Advanced filtering interface
- **Navbar**: Navigation with favorites counter
- **LoadingSpinner**: Loading state indicator

### Pages
- **HomePage**: Movie browsing and filtering
- **MovieDetailPage**: Detailed movie information
- **ActorDetailPage**: Actor profile with filmography
- **DirectorDetailPage**: Director profile with filmography
- **FavoritesPage**: User's favorite items

### State Management
- Local storage for favorites persistence
- URL-based state for filters and search
- React hooks for component state

## 🗄️ Database Schema

### Core Models

**Movies**
- id, title, release_year, description, rating, duration_minutes, poster_url
- Foreign key: director_id
- Many-to-many: genres, actors

**Actors**
- id, name, birth_date, nationality, bio, photo_url

**Directors**
- id, name, birth_date, nationality, bio, photo_url

**Genres**
- id, name, description

## 🛠️ Development

### Code Quality

#### Backend
```bash
cd backend
black .                 # Code formatting
flake8 .                # Linting
```

#### Frontend
```bash
cd frontend
npm run lint            # ESLint
npm run lint:fix        # Auto-fix issues
npm run build           # Production build
```

### Database Management

The application uses SQLite by default. To reset the database:

```bash
cd backend
rm movies.db
python run.py  # This will recreate and seed the database
```

### Adding Sample Data

The application includes seed data that's automatically loaded on first run. To manually seed:

```bash
cd backend
python -c "from app.seed_data import seed_database; seed_database()"
```

## 🚢 Deployment

### Production Build

1. **Backend Production**
   ```bash
   cd backend
   pip install gunicorn
   gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app
   ```

2. **Frontend Production**
   ```bash
   cd frontend
   npm run build
   # Serve the dist/ folder with any static file server
   ```

### Docker Production

```bash
# Build for production
docker-compose -f docker-compose.yml build

# Run in production mode
docker-compose up -d
```

## 📝 API Usage Examples

### Get Movies with Filters
```bash
curl "http://localhost:8000/api/movies/?genre=Action&min_rating=8.0&limit=10"
```

### Search Movies
```bash
curl "http://localhost:8000/api/movies/?search=batman"
```

### Get Movie Details
```bash
curl "http://localhost:8000/api/movies/1"
```

## 🔍 Error Handling

The application includes comprehensive error handling:

### Backend
- 404 for non-existent resources
- 400 for invalid request data
- 500 for server errors
- Detailed error messages in development

### Frontend
- Loading states for async operations
- Error boundaries for component errors
- User-friendly error messages
- Graceful fallbacks for missing data

## 🎯 Future Enhancements

- User authentication and authorization
- Movie reviews and ratings system
- Advanced search with filters combination
- Movie recommendations
- Watchlist functionality beyond favorites
- Movie trailers integration
- Social features (sharing, discussions)
- Admin panel for content management
- Performance optimizations (caching, pagination)
- Mobile app version

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Run linting and tests
6. Submit a pull request

## 📞 Support

If you encounter any issues or have questions:

1. Check the API documentation at `/docs`
2. Review the test files for usage examples
3. Open an issue on the repository

---

Built with ❤️ using FastAPI and React