import uvicorn
from app.main import app
from app.seed_data import seed_database

if __name__ == "__main__":
    seed_database()
    uvicorn.run(app, host="0.0.0.0", port=8000)