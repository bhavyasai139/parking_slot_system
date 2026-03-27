import React, { useState } from "react";
import axiosClient from "../api/axiosClient";

const AuthPage = ({ onLoginSuccess, theme, onToggleTheme }) => {
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (isLogin) {
        const { data } = await axiosClient.post("/auth/login", {
          email,
          password,
        });
        onLoginSuccess(data);
      } else {
        const { data } = await axiosClient.post("/auth/register", {
          name,
          email,
          password,
        });
        onLoginSuccess(data);
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const title = isLogin ? "Welcome back" : "Create account";
  const subtitle = isLogin
    ? "Sign in to manage your parking reservations."
    : "Sign up to start reserving parking slots easily.";

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 10,
            alignItems: "center",
          }}
        >
          <div>
            <h1 className="auth-title">{title}</h1>
            <p className="auth-subtitle">{subtitle}</p>
          </div>
          <button
            type="button"
            className="btn-ghost"
            style={{ fontSize: 11, padding: "4px 10px" }}
            onClick={onToggleTheme}
          >
            {theme === "dark" ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading
              ? isLogin
                ? "Signing in..."
                : "Creating account..."
              : isLogin
              ? "Login"
              : "Sign up"}
          </button>
        </form>

        <p className="auth-footer-text">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            className="btn-link"
            onClick={() => setMode(isLogin ? "register" : "login")}
          >
            {isLogin ? "Sign up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
