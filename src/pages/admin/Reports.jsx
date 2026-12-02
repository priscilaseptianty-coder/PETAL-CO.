import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext.jsx";
import { formatRupiah } from "../../data/products.js";

export default function Reports() {
  const { products, orders } = useStore();

  const totalProducts = products.length;
  const totalStock = products.reduce(
    (sum, item) => sum + (item.stock ?? item.stok ?? 0),
    0
  );

  const totalOrders = orders.length;
  const totalRevenueUsd = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const totalItemsSold = orders.reduce(
    (sum, order) =>
      sum +
      (order.items || []).reduce((s, item) => s + (item.quantity || 0), 0),
    0
  );

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Laporan Penjualan &amp; Katalog</h1>
          <p className="admin-page-subtitle">
            Ringkasan transaksi penjualan, omzet, serta ketersediaan stok katalog.
          </p>
        </div>
        <Link to="/admin/products" className="admin-secondary-btn">
          Kelola Produk →
        </Link>
      </div>

      {/* Ringkasan Penjualan */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span className="admin-stat-label">Total Pendapatan</span>
          <strong className="admin-stat-value">
            {formatRupiah(Math.round(totalRevenueUsd * 16000))}
          </strong>
          <span className="admin-muted-id">${totalRevenueUsd.toFixed(2)} USD</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-label">Total Pesanan</span>
          <strong className="admin-stat-value">{totalOrders}</strong>
          <span className="admin-muted-id">{totalItemsSold} item terjual</span>
        </div>
        <div className="admin-stat-card">
          <span className="admin-stat-label">Produk &amp; Total Stok</span>
          <strong className="admin-stat-value">
            {totalProducts} / {totalStock}
          </strong>
          <span className="admin-muted-id">Produk aktif / unit stok</span>
        </div>
      </div>

      {/* Tabel Laporan Penjualan */}
      <h2 className="checkout-section-title">Riwayat Transaksi Penjualan</h2>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>No. Pesanan</th>
              <th>Tanggal</th>
              <th>Pelanggan</th>
              <th>Item Dibeli</th>
              <th>Pembayaran</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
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
                <td>{order.paymentLabel}</td>
                <td>
                  <strong>
                    {formatRupiah(Math.round((order.total || 0) * 16000))}
                  </strong>
                  <div className="admin-muted-id">
                    ${Number(order.total || 0).toFixed(2)}
                  </div>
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
    </section>
  );
}
