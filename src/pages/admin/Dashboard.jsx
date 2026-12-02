import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext.jsx";
import { formatRupiah } from "../../data/products.js";

const PERIOD_FILTERS = [
  { id: "daily", label: "Harian" },
  { id: "weekly", label: "Mingguan" },
  { id: "monthly", label: "Bulanan" },
  { id: "yearly", label: "Tahunan" },
];

function filterOrdersByPeriod(orders, period) {
  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);
  const currentMonth = todayStr.slice(0, 7);
  const currentYear = todayStr.slice(0, 4);

  return orders.filter((order) => {
    const orderDateStr = order.date || "";
    if (!orderDateStr) return false;

    if (period === "daily") {
      return orderDateStr === todayStr;
    }

    if (period === "weekly") {
      const orderTime = new Date(`${orderDateStr}T00:00:00`).getTime();
      const todayTime = new Date(`${todayStr}T00:00:00`).getTime();
      const diffDays = (todayTime - orderTime) / (1000 * 60 * 60 * 24);
      return diffDays >= 0 && diffDays < 7;
    }

    if (period === "monthly") {
      return orderDateStr.slice(0, 7) === currentMonth;
    }

    if (period === "yearly") {
      return orderDateStr.slice(0, 4) === currentYear;
    }

    return true;
  });
}

export default function Dashboard() {
  const { products, articles, faqs, testimonials, orders } = useStore();
  const [period, setPeriod] = useState("monthly");

  const totalProducts = products.length;
  const totalStock = products.reduce(
    (sum, item) => sum + (item.stock ?? item.stok ?? 0),
    0
  );
  const outOfStock = products.filter(
    (item) => (item.stock ?? item.stok ?? 0) === 0
  ).length;

  const filteredOrders = filterOrdersByPeriod(orders, period);
  const periodRevenueUsd = filteredOrders.reduce(
    (sum, order) => sum + (order.total || 0),
    0
  );
  const periodItemsSold = filteredOrders.reduce(
    (sum, order) =>
      sum +
      (order.items || []).reduce((s, item) => s + (item.quantity || 0), 0),
    0
  );

  const activePeriodLabel =
    PERIOD_FILTERS.find((f) => f.id === period)?.label || "";

  return (
    <section className="admin-page">
      <h1 className="admin-page-title">Dashboard</h1>
      <p className="admin-page-subtitle">
        Ringkasan katalog, konten, dan laporan penjualan PETAL &amp; CO.
      </p>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span className="admin-stat-label">Total Produk</span>
          <strong className="admin-stat-value">{totalProducts}</strong>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-label">Total Stok</span>
          <strong className="admin-stat-value">{totalStock}</strong>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-label">Stok Habis</span>
          <strong className="admin-stat-value">{outOfStock}</strong>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-label">Artikel Blog</span>
          <strong className="admin-stat-value">{articles.length}</strong>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-label">Item FAQ</span>
          <strong className="admin-stat-value">{faqs.length}</strong>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-label">Testimoni</span>
          <strong className="admin-stat-value">{testimonials.length}</strong>
        </div>
      </div>

      {/* Laporan Penjualan di Dashboard */}
      <div className="admin-sales-section">
        <div className="admin-page-header">
          <div>
            <h2 className="checkout-section-title">
              Laporan Penjualan ({activePeriodLabel})
            </h2>
            <p className="admin-page-subtitle">
              Filter pendapatan dan transaksi berdasarkan periode waktu.
            </p>
          </div>

          <div
            className="admin-period-filters"
            role="group"
            aria-label="Filter periode laporan penjualan"
          >
            {PERIOD_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`admin-period-btn ${
                  period === item.id ? "active" : ""
                }`}
                onClick={() => setPeriod(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-stats-grid">
          <div className="admin-stat-card admin-stat-card--highlight">
            <span className="admin-stat-label">
              Pendapatan ({activePeriodLabel})
            </span>
            <strong className="admin-stat-value">
              {formatRupiah(Math.round(periodRevenueUsd * 16000))}
            </strong>
            <span className="admin-muted-id">
              ${periodRevenueUsd.toFixed(2)} USD
            </span>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label">
              Pesanan ({activePeriodLabel})
            </span>
            <strong className="admin-stat-value">{filteredOrders.length}</strong>
            <span className="admin-muted-id">Transaksi tercatat</span>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label">
              Item Terjual ({activePeriodLabel})
            </span>
            <strong className="admin-stat-value">{periodItemsSold}</strong>
            <span className="admin-muted-id">Unit produk</span>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <p>Belum ada transaksi penjualan pada periode {activePeriodLabel.toLowerCase()}.</p>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>No. Pesanan</th>
                  <th>Tanggal</th>
                  <th>Pelanggan</th>
                  <th>Item Dibeli</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.orderId}>
                    <td>
                      <strong>{order.orderId}</strong>
                    </td>
                    <td>{order.date}</td>
                    <td>{order.customerName}</td>
                    <td>
                      {(order.items || [])
                        .map((item) => `${item.title} (×${item.quantity})`)
                        .join(", ")}
                    </td>
                    <td>
                      <strong>
                        {formatRupiah(Math.round((order.total || 0) * 16000))}
                      </strong>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          order.status === "Selesai"
                            ? "badge--available"
                            : "badge--low"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="admin-quick-links">
        <Link to="/admin/products" className="admin-primary-btn">
          Kelola Produk →
        </Link>
        <Link to="/admin/blog" className="admin-secondary-btn">
          Kelola Blog
        </Link>
        <Link to="/admin/content" className="admin-secondary-btn">
          Kelola FAQ &amp; Testimoni
        </Link>
        <Link to="/admin/reports" className="admin-secondary-btn">
          Laporan Lengkap
        </Link>
      </div>
    </section>
  );
}
