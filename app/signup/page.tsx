"use client";

import { useState } from "react";
import "./signup.css";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    try {
        const response = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            username,
            email,
            password,
        }),
        });

        const data = await response.json();

        if (!response.ok) {
        alert(data.detail || "Something went wrong.");
        return;
        }

        alert("Account created successfully!");

        window.location.href = "/login";
    } catch (error) {
        console.error(error);
        alert("Could not connect to the server.");
    }
  }

  return (
    <main className="signup-page">
      {/* Background decorations */}
      <div className="pixel-decoration decoration-one" />
      <div className="pixel-decoration decoration-two" />

      <div className="pixel-star star-one">+</div>
      <div className="pixel-star star-two">+</div>

      <div className="signup-content">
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

        {/* Signup form */}
        <form className="signup-card" onSubmit={handleSubmit}>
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
                maxLength={50}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-field">
            <label htmlFor="email">EMAIL</label>

            <div className="input-container">
              <span className="input-symbol">@</span>

              <input
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                maxLength={255}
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
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? "●" : "○"}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div className="form-field">
            <label htmlFor="confirm-password">CONFIRM PASSWORD</label>

            <div className="input-container">
              <span className="input-symbol">■</span>

              <input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() =>
                  setShowConfirmPassword((current) => !current)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showConfirmPassword ? "●" : "○"}
              </button>
            </div>
          </div>

          {/* Create account button */}
          <button type="submit" className="signup-button">
            CREATE ACCOUNT
          </button>
        </form>

        {/* Login */}
        <div className="login-link">
          <span>Already have an account?</span>

          <a href="/login">LOGIN</a>
        </div>
      </div>
    </main>
  );
}