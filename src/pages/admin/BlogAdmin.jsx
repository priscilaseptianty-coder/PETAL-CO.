import { useState } from "react";
import { useStore } from "../../context/StoreContext.jsx";

const EMPTY_ARTICLE = {
  title: "",
  category: "SKINCARE",
  author: "Clara Wijaya",
  date: "November 30, 2026",
  readTime: "4 min read",
  excerpt: "",
  paragraphsText: "",
  tipsText: "",
};

export default function BlogAdmin() {
  const { articles, addArticle, updateArticle, deleteArticle } = useStore();
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_ARTICLE);

  function openNewForm() {
    setEditingId(null);
    setForm(EMPTY_ARTICLE);
    setShowForm(true);
  }

  function openEditForm(article) {
    setEditingId(article.id);
    setForm({
      title: article.title || "",
      category: article.category || "SKINCARE",
      author: article.author || "",
      date: article.date || "",
      readTime: article.readTime || "4 min read",
      excerpt: article.excerpt || "",
      paragraphsText: (article.paragraphs || []).join("\n\n"),
      tipsText: (article.tips || []).join("\n"),
    });
    setShowForm(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const paragraphs = form.paragraphsText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    const tips = form.tipsText
      .split("\n")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      category: form.category.trim().toUpperCase(),
      author: form.author.trim() || "PETAL & CO. Team",
      date: form.date.trim() || "November 30, 2026",
      readTime: form.readTime.trim() || "4 min read",
      excerpt: form.excerpt.trim(),
      paragraphs: paragraphs.length > 0 ? paragraphs : [form.excerpt.trim()],
      tips,
    };

    if (editingId !== null) {
      updateArticle(editingId, payload);
    } else {
      addArticle(payload);
    }
    setShowForm(false);
    setEditingId(null);
  }

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manajemen Blog / Artikel</h1>
          <p className="admin-page-subtitle">
            Tambah, edit, atau hapus artikel di The Petal Journal.
          </p>
        </div>
        <button type="button" className="admin-primary-btn" onClick={openNewForm}>
          + Tambah Artikel
        </button>
      </div>

      {showForm && (
        <form className="admin-form-card" onSubmit={handleSubmit}>
          <h2 className="checkout-section-title">
            {editingId !== null ? "Edit Artikel" : "Tulis Artikel Baru"}
          </h2>

          <div className="form-group">
            <label className="form-label" htmlFor="blog-title">
              Judul Artikel
            </label>
            <input
              id="blog-title"
              name="title"
              type="text"
              className="form-input"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label className="form-label" htmlFor="blog-cat">
                Kategori
              </label>
              <select
                id="blog-cat"
                name="category"
                className="form-input"
                value={form.category}
                onChange={handleChange}
              >
                <option value="SKINCARE">SKINCARE</option>
                <option value="MAKEUP">MAKEUP</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="blog-author">
                Penulis
              </label>
              <input
                id="blog-author"
                name="author"
                type="text"
                className="form-input"
                value={form.author}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="blog-time">
                Waktu Baca
              </label>
              <input
                id="blog-time"
                name="readTime"
                type="text"
                className="form-input"
                value={form.readTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="blog-excerpt">
              Ringkasan Singkat
            </label>
            <textarea
              id="blog-excerpt"
              name="excerpt"
              rows="2"
              className="form-input"
              value={form.excerpt}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="blog-paragraphs">
              Isi Artikel (pisahkan antar paragraf dengan baris kosong)
            </label>
            <textarea
              id="blog-paragraphs"
              name="paragraphsText"
              rows="5"
              className="form-input"
              value={form.paragraphsText}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="blog-tips">
              Catatan Ritual (1 poin per baris)
            </label>
            <textarea
              id="blog-tips"
              name="tipsText"
              rows="3"
              className="form-input"
              value={form.tipsText}
              onChange={handleChange}
            />
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="admin-primary-btn">
              {editingId !== null ? "Simpan Artikel" : "Terbitkan Artikel"}
            </button>
            <button
              type="button"
              className="admin-secondary-btn"
              onClick={() => setShowForm(false)}
            >
              Batal
            </button>
          </div>
        </form>
      )}

      <div className="admin-cards-list">
        {articles.map((article) => (
          <article key={article.id} className="admin-item-card">
            <div className="admin-item-card-main">
              <span className="blog-card-tag">{article.category}</span>
              <h3 className="admin-item-card-title">{article.title}</h3>
              <p className="admin-page-subtitle">
                {article.author} · {article.date} · {article.readTime}
              </p>
              <p className="admin-item-card-desc">{article.excerpt}</p>
            </div>
            <div className="admin-row-actions">
              <button
                type="button"
                className="admin-secondary-btn"
                onClick={() => openEditForm(article)}
              >
                Edit
              </button>
              <button
                type="button"
                className="admin-danger-btn"
                onClick={() => deleteArticle(article.id)}
              >
                Hapus
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
