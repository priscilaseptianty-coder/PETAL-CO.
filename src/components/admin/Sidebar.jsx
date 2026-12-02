import { NavLink, Link, useNavigate } from "react-router-dom";

export default function Sidebar({ onLogout }) {
  const navigate = useNavigate();

  function handleLogoutClick() {
    if (onLogout) {
      onLogout();
    }
    navigate("/admin/login", { replace: true });
  }

  return (
    <aside className="admin-sidebar" aria-label="Menu Admin">
      <div className="admin-sidebar-brand">
        <span className="admin-brand-title">PETAL &amp; CO.</span>
        <span className="admin-brand-sub">Admin Katalog</span>
      </div>

      <nav className="admin-sidebar-nav">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `admin-nav-link ${isActive ? "active" : ""}`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `admin-nav-link ${isActive ? "active" : ""}`
          }
        >
          Products
        </NavLink>
        <NavLink
          to="/admin/blog"
          className={({ isActive }) =>
            `admin-nav-link ${isActive ? "active" : ""}`
          }
        >
          Blog
        </NavLink>
        <NavLink
          to="/admin/content"
          className={({ isActive }) =>
            `admin-nav-link ${isActive ? "active" : ""}`
          }
        >
          FAQ &amp; Testimoni
        </NavLink>
        <NavLink
          to="/admin/reports"
          className={({ isActive }) =>
            `admin-nav-link ${isActive ? "active" : ""}`
          }
        >
          Laporan
        </NavLink>
        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `admin-nav-link ${isActive ? "active" : ""}`
          }
        >
          Settings
        </NavLink>
      </nav>

      <div className="admin-sidebar-footer">
        <button
          type="button"
          className="admin-logout-btn"
          onClick={handleLogoutClick}
        >
          Logout
        </button>
        <Link to="/" className="admin-store-link">
          ← Lihat Toko
        </Link>
      </div>
    </aside>
  );
}
