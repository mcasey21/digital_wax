"use client";

import { useState } from "react";
import "./add-vinyl.css";

export default function AddVinylPage() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [coverUrl, setCoverUrl] = useState("");

async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  try {
    const response = await fetch("http://localhost:8000/vinyls/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        title,
        artist,
        year: year ? Number(year) : null,
        genre: genre || null,
        cover_url: coverUrl || null,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Failed to add vinyl:", data);
      alert(data.detail || "Could not add vinyl.");
      return;
    }

    console.log("Vinyl added:", data);

    window.location.href = "/landing";
  } catch (error) {
    console.error(error);
    alert("Could not connect to the server.");
  }
}

  return (
    <main className="add-vinyl-page">

      {/* Background vinyl records */}

      <div className="background-vinyl background-vinyl-left">
        <div className="vinyl-label"></div>
      </div>

      <div className="background-vinyl background-vinyl-right">
        <div className="vinyl-label"></div>
      </div>

      {/* Add Vinyl form */}

      <section className="add-vinyl-card">
        <h1>ADD VINYL</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">ALBUM TITLE</label>

            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter album title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="artist">ARTIST</label>

            <input
              id="artist"
              type="text"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="Enter artist"
            />
          </div>

          <div className="form-group">
            <label htmlFor="year">YEAR</label>

            <input
              id="year"
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="1994"
            />
          </div>

          <div className="form-group">
            <label htmlFor="genre">GENRE</label>

            <input
              id="genre"
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="Hip Hop"
            />
          </div>

          <div className="form-group">
            <label htmlFor="cover-url">COVER URL</label>

            <input
              id="cover-url"
              type="text"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <button type="submit">
            + ADD VINYL
          </button>
        </form>
      </section>

    </main>
  );
}