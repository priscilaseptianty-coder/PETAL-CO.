import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext.jsx";
import { formatRupiah } from "../../data/products.js";

const EMPTY_PRODUCT_FORM = {
  title: "",
  category: "skincare",
  volume: "30 ml",
  skinType: "All Skin Types",
  ingredients: "",
  howToUse: "",
  price: 20,
  stock: 10,
  rating: 4.8,
  description: "",
  thumbnail: "/images/product-1-serum.jpg",
};

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState(EMPTY_PRODUCT_FORM);

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleAddSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    addProduct({
      ...form,
      title: form.title.trim(),
      description: form.description.trim() || "Produk pilihan PETAL & CO.",
      thumbnail: form.thumbnail.trim() || "/images/product-1-serum.jpg",
    });
    setForm(EMPTY_PRODUCT_FORM);
    setShowAddForm(false);
  }

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manajemen Produk</h1>
          <p className="admin-page-subtitle">
            Tambah produk, ubah harga &amp; stok cepat, atau klik Edit untuk detail lengkap.
          </p>
        </div>
        <button
          type="button"
          className="admin-primary-btn"
          onClick={() => setShowAddForm((prev) => !prev)}
        >
          {showAddForm ? "Tutup Form" : "+ Tambah Produk"}
        </button>
      </div>

      {showAddForm && (
        <form className="admin-form-card" onSubmit={handleAddSubmit}>
          <h2 className="checkout-section-title">Tambah Produk Baru</h2>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="new-title">
                Nama Produk
              </label>
              <input
                id="new-title"
                name="title"
                type="text"
                className="form-input"
                placeholder="Contoh: Rose Lip Balm"
                value={form.title}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="new-category">
                Kategori
              </label>
              <select
                id="new-category"
                name="category"
                className="form-input"
                value={form.category}
                onChange={handleFormChange}
              >
                <option value="skincare">Skincare</option>
                <option value="makeup">Makeup</option>
              </select>
            </div>
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label className="form-label" htmlFor="new-price">
                Harga (USD) · {formatRupiah(Number(form.price || 0) * 16000)}
              </label>
              <input
                id="new-price"
                name="price"
                type="number"
                min="1"
                step="0.5"
                className="form-input"
                value={form.price}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="new-stock">
                Stok
              </label>
              <input
                id="new-stock"
                name="stock"
                type="number"
                min="0"
                className="form-input"
                value={form.stock}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="new-rating">
                Rating (1–5)
              </label>
              <input
                id="new-rating"
                name="rating"
                type="number"
                min="1"
                max="5"
                step="0.1"
                className="form-input"
                value={form.rating}
                onChange={handleFormChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="new-thumb">
              URL / Path Gambar
            </label>
            <input
              id="new-thumb"
              name="thumbnail"
              type="text"
              className="form-input"
              placeholder="/images/product-1-serum.jpg"
              value={form.thumbnail}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="new-desc">
              Deskripsi Produk
            </label>
            <textarea
              id="new-desc"
              name="description"
              rows="2"
              className="form-input"
              placeholder="Deskripsi singkat manfaat dan kandungan produk..."
              value={form.description}
              onChange={handleFormChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="new-volume">
                Ukuran / Volume (ml / g)
              </label>
              <input
                id="new-volume"
                name="volume"
                type="text"
                className="form-input"
                placeholder="30 ml"
                value={form.volume}
                onChange={handleFormChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="new-skintype">
                Cocok Untuk Tipe Kulit
              </label>
              <input
                id="new-skintype"
                name="skinType"
                type="text"
                className="form-input"
                placeholder="All Skin Types, Sensitive Skin"
                value={form.skinType}
                onChange={handleFormChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="new-ingredients">
                Ingredients
              </label>
              <textarea
                id="new-ingredients"
                name="ingredients"
                rows="2"
                className="form-input"
                placeholder="Niacinamide, Hyaluronic Acid, ..."
                value={form.ingredients}
                onChange={handleFormChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="new-how">
                Cara Pemakaian
              </label>
              <textarea
                id="new-how"
                name="howToUse"
                rows="2"
                className="form-input"
                placeholder="Aplikasikan merata pada wajah..."
                value={form.howToUse}
                onChange={handleFormChange}
              />
            </div>
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="admin-primary-btn">
              Simpan Produk
            </button>
          </div>
        </form>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Produk</th>
              <th>Kategori</th>
              <th>Harga (USD / IDR)</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="admin-product-cell">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="admin-table-thumb"
                    />
                    <div>
                      <strong>{product.title}</strong>
                      <div className="admin-muted-id">ID #{product.id}</div>
                    </div>
                  </div>
                </td>
                <td className="admin-cap">{product.category}</td>
                <td>
                  <div className="admin-inline-price">
                    <span>$</span>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      className="admin-mini-input"
                      value={product.price}
                      onChange={(e) =>
                        updateProduct(product.id, { price: e.target.value })
                      }
                      aria-label={`Ubah harga ${product.title}`}
                    />
                  </div>
                  <div className="admin-muted-id">
                    {formatRupiah(product.price * 16000)}
                  </div>
                </td>
                <td>
                  <div className="admin-stock-controls">
                    <button
                      type="button"
                      className="admin-mini-btn"
                      onClick={() =>
                        updateProduct(product.id, {
                          stock: Math.max(0, product.stock - 1),
                        })
                      }
                      aria-label={`Kurangi stok ${product.title}`}
                    >
                      −
                    </button>
                    <span className="admin-stock-num">{product.stock}</span>
                    <button
                      type="button"
                      className="admin-mini-btn"
                      onClick={() =>
                        updateProduct(product.id, { stock: product.stock + 1 })
                      }
                      aria-label={`Tambah stok ${product.title}`}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>
                  <div className="admin-row-actions">
                    <Link
                      to={`/admin/products/${product.id}`}
                      className="admin-table-link"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="admin-danger-link"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
