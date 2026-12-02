import { Link } from "react-router-dom";

export default function AdminNotFound() {
  return (
    <section className="admin-page">
      <h1 className="admin-page-title">404 - Halaman Admin Tidak Ditemukan</h1>
      <p className="admin-page-subtitle">
        Halaman admin yang kamu cari tidak tersedia.
      </p>
      <Link to="/admin" className="admin-primary-btn">
        Kembali ke Dashboard
      </Link>
    </section>
  );
}
