"use client";

import { useEffect, useState } from "react";
import "./landing.css";

type Vinyl = {
  id: string;
  title: string;
  artist: string;
  year: string;
  genre: string;
  coverUrl?: string;
};

type Friend = {
  id: string;
  username: string;
};

type Group = {
  id: string;
  name: string;
};

export default function LandingPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [username, setUsername] = useState("");

  const [vinyls, setVinyls] = useState<Vinyl[]>([]);
  const [friends] = useState<Friend[]>([]);
  const [groups] = useState<Group[]>([]);

  useEffect(() => {
    async function checkAuthentication() {
      try {
        const response = await fetch(
          "http://localhost:8000/auth/landing",
          {
            credentials: "include",
          }
        );

        if (!response.ok) {
          window.location.href = "/login";
          return;
        }

        const data = await response.json();

        setUsername(data.username);
        setAuthenticated(true);

        const vinylResponse = await fetch(
          "http://localhost:8000/vinyls/",
          {
            credentials: "include",
          }
        );

        if (!vinylResponse.ok) {
          console.error("Could not load vinyls");
          return;
        }

        const vinylData = await vinylResponse.json();

        setVinyls(vinylData);
      } catch {
        window.location.href = "/login";
      } finally {
        setCheckingAuth(false);
      }
    }

    checkAuthentication();
  }, []);

  if (checkingAuth || !authenticated) {
    return null;
  }

  return (
    <main
      className={`dashboard-page ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
    >
      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-digital">DIGITAL</div>
          <div className="sidebar-wax">WAX</div>
        </div>

        <nav className="main-nav">
          <button className="nav-item active">
            <span className="nav-icon collection-icon">
              ▤
            </span>

            <span className="nav-label">
              COLLECTION
            </span>
          </button>

          <button className="nav-item" 
              onClick={() => {
                window.location.href = "/add-vinyl";
              }}
            >
            <span className="nav-icon add-icon">
              +
            </span>

            <span className="nav-label">
              ADD VINYL
            </span>
          </button>

          <button className="nav-item">
            <span className="nav-icon friends-icon">
              ♟♟
            </span>

            <span className="nav-label">
              FRIENDS
            </span>
          </button>

          <button className="nav-item">
            <span className="nav-icon groups-icon">
              ♟♟♟
            </span>

            <span className="nav-label">
              GROUPS
            </span>
          </button>
        </nav>

        {/* FRIENDS */}

        <div className="sidebar-section">
          <button className="section-header">
            <span>FRIENDS</span>
            <span>⌄</span>
          </button>

          <div className="friend-list">
            {friends.length === 0 ? (
              <div className="empty-sidebar">
                No friends yet
              </div>
            ) : (
              friends.map((friend) => (
                <div className="friend" key={friend.id}>
                  <div className="friend-avatar">
                    {friend.username.charAt(0).toUpperCase()}
                  </div>

                  <span>{friend.username}</span>

                  <span className="online-dot" />
                </div>
              ))
            )}
          </div>
        </div>

        {/* GROUPS */}

        <div className="sidebar-section">
          <button className="section-header">
            <span>GROUPS</span>
            <span>⌄</span>
          </button>

          <div className="group-list">
            {groups.length === 0 ? (
              <div className="empty-sidebar">
                No groups yet
              </div>
            ) : (
              groups.map((group) => (
                <button
                  className="group-item"
                  key={group.id}
                >
                  <span className="group-icon">
                    ◆
                  </span>

                  {group.name}
                </button>
              ))
            )}
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}

      <section className="main-area">
        <header className="top-bar">

          <div className="top-left">
            <button
              className="menu-button"
              onClick={() =>
                setSidebarCollapsed((current) => !current)
              }
              aria-label="Toggle sidebar"
            >
              ☰
            </button>

            <div className="record-logo">
              <div className="mini-record">
                <div className="mini-record-label" />
                <div className="mini-record-hole" />
              </div>
            </div>
          </div>

          <div className="top-right">
            <button
              className="settings-button"
              aria-label="Settings"
            >
              ⚙
            </button>

            <button className="profile-button">
              <div className="profile-avatar">
                {username.charAt(0).toUpperCase()}
              </div>

              <span>{username}</span>

            </button>
          </div>
        </header>

        {/* CONTENT */}

        <div className="content">
          <div className="content-heading">
            <h1>VINYLS</h1>
          </div>

          <div className="collection-controls">

            <div className="search-box">
              <span className="search-icon">
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search your collection..."
              />
            </div>

            <select defaultValue="">
              <option value="">
                All Genres
              </option>

              <option value="hip-hop">
                Hip Hop
              </option>

              <option value="rock">
                Rock
              </option>

              <option value="alternative">
                Alternative
              </option>
            </select>

            <select defaultValue="recent">
              <option value="recent">
                Recently Added
              </option>

              <option value="oldest">
                Oldest Added
              </option>

              <option value="title">
                Title A-Z
              </option>

              <option value="artist">
                Artist A-Z
              </option>

              <option value="year">
                Release Year
              </option>
            </select>

              <button
                  className="add-vinyl-button"
                  onClick={() => {
                    window.location.href = "/add-vinyl";
                  }}
                >
              <span>+</span>
              ADD VINYL
            </button>
          </div>

          {/* VINYLS */}

          {vinyls.length === 0 ? (
            <div className="empty-collection">
              <div className="empty-record">
                <div className="empty-record-label" />
                <div className="empty-record-hole" />
              </div>

              <h2>
                YOUR COLLECTION IS EMPTY
              </h2>

              <p>
                Add your first vinyl to start building
                your collection.
              </p>

              <button className="empty-add-button" 
                  onClick={() => {
                    window.location.href = "/add-vinyl";
                      }}
                >
                + ADD YOUR FIRST VINYL
              </button>
            </div>
          ) : (
            <div className="vinyl-grid">
              {vinyls.map((vinyl) => (
                <article
                  className="vinyl-card"
                  key={vinyl.id}
                >
                  <button className="card-menu">
                    ⋮
                  </button>

                  <div className="album-cover">
                    {vinyl.coverUrl ? (
                      <img
                        src={vinyl.coverUrl}
                        alt={`${vinyl.title} album cover`}
                      />
                    ) : (
                      <div className="cover-placeholder">
                        NO COVER
                      </div>
                    )}
                  </div>

                  <div className="vinyl-info">
                    <h2>{vinyl.title}</h2>

                    <p className="artist">
                      {vinyl.artist}
                    </p>

                    <p className="metadata">
                      {vinyl.year}

                      <span>|</span>

                      {vinyl.genre}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}