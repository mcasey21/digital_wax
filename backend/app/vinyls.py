from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.schemas import VinylCreate
from app.models import User, Vinyl
from app.auth import get_current_user

router = APIRouter(prefix="/vinyls", tags=["vinyls"])


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_vinyls(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    vinyls = (
        db.query(Vinyl)
        .filter(Vinyl.user_id == current_user.id)
        .all()
    )

    return vinyls

@router.post("/")
def create_vinyl(
    vinyl: VinylCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    new_vinyl = Vinyl(
        user_id=current_user.id,
        title=vinyl.title,
        artist=vinyl.artist,
        year=vinyl.year,
        genre=vinyl.genre,
        label=vinyl.label,
        cover_url=vinyl.cover_url,
    )

    db.add(new_vinyl)
    db.commit()
    db.refresh(new_vinyl)

    return new_vinyl