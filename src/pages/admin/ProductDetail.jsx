import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useStore } from "../../context/StoreContext.jsx";
import { formatRupiah } from "../../data/products.js";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, updateProduct, deleteProduct } = useStore();
  const product = products.find((item) => String(item.id) === String(id));

  const [form, setForm] = useState({
    title: "",
    category: "skincare",
    volume: "",
    skinType: "",
    ingredients: "",
    howToUse: "",
    price: 0,
    stock: 0,
    rating: 4.8,
    description: "",
    thumbnail: "",
  });

  useEffect(() => {
    if (product) {
      setForm({
        title: product.title || "",
        category: product.category || "skincare",
        volume: product.volume || "",
        skinType: product.skinType || "",
        ingredients: product.ingredients || "",
        howToUse: product.howToUse || "",
        price: product.price ?? 0,
        stock: product.stock ?? 0,
        rating: product.rating ?? 4.8,
        description: product.description || "",
        thumbnail: product.thumbnail || "",
      });
    }
  }, [product]);

  if (!product) {
    return (
      <section className="admin-page">
        <h1 className="admin-page-title">Produk Tidak Ditemukan</h1>
        <p className="admin-page-subtitle">
          Produk dengan ID #{id} tidak tersedia di katalog.
        </p>
        <Link to="/admin/products" className="admin-primary-btn">
          ← Kembali ke Daftar Produk
        </Link>
      </section>
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    updateProduct(product.id, {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      thumbnail: form.thumbnail.trim(),
    });
  }

  function handleDelete() {
    deleteProduct(product.id);
    navigate("/admin/products");
  }

  return (
    <section className="admin-page">
      <Link to="/admin/products" className="back-link">
        ← Kembali ke Daftar Produk
      </Link>

      <div className="admin-detail-edit-grid">
        <div className="admin-form-card admin-preview-card">
          <img
            src={form.thumbnail || product.thumbnail}
            alt={form.title}
            className="admin-detail-preview-img"
          />
          <span className="product-category">{form.category}</span>
          <h2 className="admin-preview-title">{form.title}</h2>
          <p className="admin-preview-price">
            ${form.price} · {formatRupiah(Number(form.price || 0) * 16000)}
          </p>
          <p className="admin-page-subtitle">Stok saat ini: {form.stock} pcs</p>
        </div>

        <form className="admin-form-card" onSubmit={handleSubmit}>
          <h1 className="admin-page-title">Edit Detail Produk #{product.id}</h1>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-title">
              Nama Produk
            </label>
            <input
              id="edit-title"
              name="title"
              type="text"
              className="form-input"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="edit-category">
                Kategori
              </label>
              <select
                id="edit-category"
                name="category"
                className="form-input"
                value={form.category}
                onChange={handleChange}
              >
                <option value="skincare">Skincare</option>
                <option value="makeup">Makeup</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-rating">
                Rating
              </label>
              <input
                id="edit-rating"
                name="rating"
                type="number"
                min="1"
                max="5"
                step="0.1"
                className="form-input"
                value={form.rating}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="edit-price">
                Harga (USD)
              </label>
              <input
                id="edit-price"
                name="price"
                type="number"
                min="1"
                step="0.5"
                className="form-input"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-stock">
                Jumlah Stok
              </label>
              <input
                id="edit-stock"
                name="stock"
                type="number"
                min="0"
                className="form-input"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-thumb">
              URL / Path Foto Produk
            </label>
            <input
              id="edit-thumb"
              name="thumbnail"
              type="text"
              className="form-input"
              value={form.thumbnail}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-desc">
              Deskripsi Lengkap
            </label>
            <textarea
              id="edit-desc"
              name="description"
              rows="3"
              className="form-input"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="edit-volume">
                Ukuran / Volume (ml / g)
              </label>
              <input
                id="edit-volume"
                name="volume"
                type="text"
                className="form-input"
                placeholder="Contoh: 30 ml"
                value={form.volume}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-skintype">
                Cocok Untuk Tipe Kulit
              </label>
              <input
                id="edit-skintype"
                name="skinType"
                type="text"
                className="form-input"
                placeholder="Contoh: All Skin Types, Sensitive Skin"
                value={form.skinType}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-ingredients">
              Ingredients / Kandungan
            </label>
            <textarea
              id="edit-ingredients"
              name="ingredients"
              rows="2"
              className="form-input"
              value={form.ingredients}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-how">
              Cara Pemakaian
            </label>
            <textarea
              id="edit-how"
              name="howToUse"
              rows="2"
              className="form-input"
              value={form.howToUse}
              onChange={handleChange}
            />
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="admin-primary-btn">
              Simpan Perubahan
            </button>
            <button
              type="button"
              className="admin-danger-btn"
              onClick={handleDelete}
            >
              Hapus Produk
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
