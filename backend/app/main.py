from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.database import engine
from app.auth import router as auth_router
from app.vinyls import router as vinyl_router

from app.music import router as music_router

app = FastAPI(title="Digital Wax API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(vinyl_router)
app.include_router(music_router)

@app.get("/")
def root():
    return {"message": "Digital Wax API is running"}


@app.get("/db-test")
def database_test():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1"))
        return {"database": result.scalar()}

