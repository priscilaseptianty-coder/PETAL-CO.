import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar.jsx";
import AdminNavbar from "../components/admin/Navbar.jsx";
import { useStore } from "../context/StoreContext.jsx";

export default function AdminLayout({ onLogout }) {
  const { toastMessage } = useStore();

  return (
    <div className="admin-shell">
      <Sidebar onLogout={onLogout} />
      <div className="admin-main">
        <AdminNavbar />
        <div className="admin-content">
          <Outlet />
        </div>
      </div>

      {toastMessage && (
        <div className="admin-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
