from fastapi import APIRouter, HTTPException, Query
import httpx

router = APIRouter(prefix="/music", tags=["music"])

MUSICBRAINZ_URL = "https://musicbrainz.org/ws/2/release/"


@router.get("/search")
async def search_music(
    q: str = Query(min_length=2, max_length=200),
):
    params = {
        "query": q,
        "fmt": "json",
        "limit": 10,
    }

    headers = {
        "User-Agent": "DigitalWax/1.0 (college project)",
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                MUSICBRAINZ_URL,
                params=params,
                headers=headers,
            )

            response.raise_for_status()
            data = response.json()

    except httpx.HTTPError as error:
        print(f"MusicBrainz request failed: {error}")

        raise HTTPException(
            status_code=502,
            detail=f"MusicBrainz request failed: {error}",
        )


    results = []

    for release in data.get("releases", []):
        # Extract artist names
        artist_credit = release.get("artist-credit", [])
        artists = []

        for credit in artist_credit:
            if isinstance(credit, dict):
                artist = credit.get("artist", {})
                name = artist.get("name")

                if name:
                    artists.append(name)

        # Extract release year
        release_date = release.get("date")
        year = int(release_date[:4]) if release_date and release_date[:4].isdigit() else None

        # Extract format, if supplied
        media = release.get("media", [])
        formats = [
            item.get("format")
            for item in media
            if item.get("format")
        ]
        record_format = ", ".join(formats) if formats else None

        # Extract label, if supplied
        label_info = release.get("label-info", [])
        labels = []

        for info in label_info:
            label_name = info.get("label", {}).get("name")

            if label_name:
                labels.append(label_name)

        # Extract genre where available
        release_group = release.get("release-group", {})
        genre_data = (
            release.get("genres")
            or release_group.get("genres")
            or release.get("tags")
            or release_group.get("tags")
            or []
        )

        genres = [
            item.get("name")
            for item in genre_data
            if item.get("name")
        ]

        results.append({
            "id": release.get("id"),
            "title": release.get("title"),
            "artist": ", ".join(artists),
            "year": year,
            "country": release.get("country"),
            "format": record_format,
            "label": ", ".join(labels) if labels else None,
            "genre": ", ".join(genres) if genres else None,
            "track_count": release.get("track-count"),
        })

    return {"results": results}
