from pydantic import BaseModel, EmailStr, constr


class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    message: str
    username: str
    email: EmailStr

class UserLogin(BaseModel):
    """
    Credentials that a user submits to log in.
    """
    username: constr(strip_whitespace=True, min_length=3, max_length=50)
    password: constr(min_length=6, max_length=128)

# new schema that includes the token – used only by /login
class UserLoginResponse(UserResponse):
    access_token: str

class VinylCreate(BaseModel):
    title: str
    artist: str
    year: int | None = None
    genre: str | None = None
    label: str | None = None
    cover_url: str | None = None