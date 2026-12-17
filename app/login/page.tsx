"use client";

import { useState } from "react";
import "./login.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
  event.preventDefault();

  try {
    const response = await fetch("http://localhost:8000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        username,
        password,
      }),
    });
    
    const data = await response.json();

    if (!response.ok) {
      alert(data.detail || "Invalid username or password.");
      return;
    }

    console.log("Login successful:", data);

    window.location.href = "/landing";
  } catch (error) {
    console.error(error);
    alert("Could not connect to the server.");
  }
}

  return (
    <main className="login-page">
      {/* Background decorations */}
      <div className="pixel-decoration decoration-one" />
      <div className="pixel-decoration decoration-two" />

      <div className="pixel-star star-one">+</div>
      <div className="pixel-star star-two">+</div>

      <div className="login-content">
        {/* Logo */}
        <div className="brand">
          <h1 className="brand-digital">DIGITAL</h1>
          <h2 className="brand-wax">WAX</h2>
        </div>

        {/* Vinyl */}
        <div className="record-area">
          <div className="record">
            <div className="record-highlight" />

            <div className="record-groove groove-1" />
            <div className="record-groove groove-2" />
            <div className="record-groove groove-3" />
            <div className="record-groove groove-4" />

            <div className="record-label">
              <div className="record-hole" />
            </div>
          </div>

          <div className="record-motion motion-left">
            <span />
            <span />
            <span />
          </div>

          <div className="record-motion motion-right">
            <span />
            <span />
            <span />
          </div>
        </div>

        {/* Login form */}
        <form className="login-card" onSubmit={handleSubmit}>
          {/* Username */}
          <div className="form-field">
            <label htmlFor="username">USERNAME</label>

            <div className="input-container">
              <span className="input-symbol">●</span>

              <input
                id="username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-field">
            <label htmlFor="password">PASSWORD</label>

            <div className="input-container">
              <span className="input-symbol">■</span>

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />

            <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                >
                {showPassword ? "●" : "○"}
            </button>
            </div>
          </div>

          {/* Login button */}
          <button type="submit" className="login-button">
            LOGIN
          </button>
        </form>

        {/* Sign up */}
        <div className="signup">
          <span>Don't have an account?</span>

          <a href="/signup" className="signup-link">SIGN UP</a>
        </div>
      </div>
    </main>
  );
}