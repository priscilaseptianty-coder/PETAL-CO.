import { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";

const ADMIN_EMAIL = "admin@petalnco.com";
const ADMIN_PASSWORD = "petal2026";

export default function AdminLogin({ isAuthenticated, onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL &&
      password === ADMIN_PASSWORD
    ) {
      setError("");
      onLogin();
      navigate("/admin", { replace: true });
      return;
    }

    setError("Email atau password admin salah. Silakan coba lagi.");
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <span className="section-eyebrow">PETAL &amp; CO.</span>
          <h1 className="admin-login-title">Admin Login</h1>
          <p className="admin-login-subtitle">
            Masuk untuk mengelola katalog produk toko.
          </p>
        </div>

        {error && (
          <div className="admin-login-error" role="alert">
            <p>{error}</p>
          </div>
        )}

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-email">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              className="form-input"
              placeholder="admin@petalnco.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              className="form-input"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="admin-login-submit">
            Masuk ke Admin
          </button>
        </form>

        <Link to="/" className="admin-login-back">
          ← Kembali ke Toko
        </Link>
      </div>
    </main>
  );
}
