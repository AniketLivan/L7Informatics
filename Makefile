.PHONY: help install-backend install-frontend install test lint build clean dev

help:
	@echo "Available commands:"
	@echo "  install          Install all dependencies"
	@echo "  install-backend  Install backend dependencies"
	@echo "  install-frontend Install frontend dependencies"
	@echo "  test             Run all tests"
	@echo "  lint             Run all linting"
	@echo "  build            Build both frontend and backend"
	@echo "  dev              Start development servers"
	@echo "  clean            Clean build artifacts"

install: install-backend install-frontend

install-backend:
	cd backend && pip install -r requirements.txt

install-frontend:
	cd frontend && npm install

test:
	cd backend && python -m pytest tests/ -v
	cd frontend && npm run test

lint:
	cd backend && black . && flake8 .
	cd frontend && npm run lint

build:
	cd frontend && npm run build
	@echo "Frontend built successfully"

dev:
	@echo "Starting backend server..."
	cd backend && python run.py &
	@echo "Starting frontend server..."
	cd frontend && npm run dev

clean:
	cd frontend && rm -rf dist node_modules
	cd backend && find . -type d -name __pycache__ -exec rm -rf {} +
	cd backend && rm -f movies.db

docker-build:
	docker compose build

docker-up:
	docker compose up

docker-down:
	docker compose down

docker-dev:
	docker compose -f docker-compose.dev.yml up --build

docker-logs:
	docker compose logs -f

docker-clean:
	docker compose down -v
	docker system prune -f