from fastapi import APIRouter, Cookie, Depends, HTTPException, Response, status
from sqlalchemy.orm import Session
from argon2 import PasswordHasher
from app.schemas import UserCreate, UserLogin, UserLoginResponse, UserResponse
from dotenv import load_dotenv
import os

from app.database import SessionLocal
from app.models import User

import datetime
from typing import Dict
from jose import JWTError, jwt

router = APIRouter(prefix="/auth", tags=["auth"])

password_hasher = PasswordHasher()

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = "HS256"

def create_access_token(data: Dict, expires_delta: datetime.timedelta | None = None):
    """
    Create a JWT containing the supplied data.
    """
    to_encode = data.copy()
    now = datetime.datetime.utcnow()
    to_encode.update({"iat": now, "nbf": now})  # issued at, not before

    if expires_delta:
        expire = now + expires_delta
    else:
        # default 30 minutes
        expire = now + datetime.timedelta(minutes=30)
    to_encode.update({"exp": expire})

    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


@router.post("/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(
        (User.username == user.username) |
        (User.email == user.email)
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Username or email already exists",
        )

    new_user = User(
        username=user.username,
        email=user.email,
        password_hash=password_hasher.hash(user.password),
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User created successfully",
        "username": new_user.username,
        "email": new_user.email,
    }

@router.post("/login", response_model=UserResponse)
def login(
    credentials: UserLogin,
    response: Response,
    db: Session = Depends(get_db)
):
    """
    Validate credentials and return a signed JWT.
    """
    user = db.query(User).filter(User.username == credentials.username).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username/email or password",
        )

    try:
        password_hasher.verify(user.password_hash, credentials.password)
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username/email or password",
        )

    # Password verified – issue a token
    access_token = create_access_token(
        data={"sub": str(user.id)},
        expires_delta=datetime.timedelta(minutes=60)
    )

    response.set_cookie(
    key="access_token",
    value=access_token,
    httponly=True,
    secure=False,
    samesite="lax",
    max_age=60 * 60,
)

    return {
        "message": "Login successful",
        "username": user.username,
        "email": user.email,
    }


def get_current_user(
    access_token: str | None = Cookie(default=None),
    db: Session = Depends(get_db)
):
    """
    Decode the JWT from the HttpOnly cookie, fetch the user from DB,
    and return it.
    """
    if access_token is None:
        raise HTTPException(
            status_code=401,
            detail="Could not validate credentials"
        )

    try:
        payload = jwt.decode(
            access_token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        user_id: str = payload.get("sub")

        if user_id is None:
            raise HTTPException(
                status_code=401,
                detail="Could not validate credentials"
            )

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Could not validate credentials"
        )

    user = db.query(User).filter(User.id == user_id).first()

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user

@router.get("/landing")
def landing(current_user: User = Depends(get_current_user)):
    """
    Protected endpoint. Only a logged-in user can reach here.
    """
    return {
        "username": current_user.username,
        "email": current_user.email,
    }