# Digital Wax

Digital Wax is a retro-styled web app for cataloguing physical vinyl records. Collectors can create an account, add records manually and browse their own collection. The API can search MusicBrainz for specific releases. Search and import in the Add Vinyl form are still in development.

## Local setup

Use Node.js 22 or newer, npm, Python 3.14 and PostgreSQL. Create an empty PostgreSQL database and give your local database user permission to create tables in it.

From the project root on macOS or Linux, set up the FastAPI backend.

```sh
cd backend
python3.14 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
python -c "import secrets; print(secrets.token_hex(32))"
```

Set SECRET_KEY in backend/.env to the generated value. Update DATABASE_URL with your local PostgreSQL username, password and database name. Keep this file private.

Run the migrations and start the API from the backend directory.

```sh
alembic upgrade head
uvicorn app.main:app --reload
```

In a second terminal, start the Next.js frontend from the project root.

```sh
npm ci
npm run dev
```

Open [Digital Wax](http://localhost:3000) to register and sign in. Use the [API docs](http://localhost:8000/docs) to try the MusicBrainz search with a query like `Nas Illmatic`.

The current cookie and CORS settings are for local development.
