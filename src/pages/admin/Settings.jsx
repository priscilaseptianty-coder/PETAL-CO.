import { useState, useEffect } from "react";
import { useStore } from "../../context/StoreContext.jsx";

export default function Settings() {
  const { settings, updateSettings, resetStoreData } = useStore();
  const [form, setForm] = useState(settings);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    updateSettings(form);
  }

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Pengaturan Toko &amp; Kontak</h1>
          <p className="admin-page-subtitle">
            Perubahan di sini langsung memperbarui Contact Page, Footer, Hero, dan tombol WhatsApp/SMS/Email.
          </p>
        </div>
        <button
          type="button"
          className="admin-danger-btn"
          onClick={resetStoreData}
        >
          Reset Semua Data ke Default
        </button>
      </div>

      <form className="admin-settings-grid" onSubmit={handleSubmit}>
        <div className="admin-form-card">
          <h2 className="checkout-section-title">Kontak &amp; Sosial Media</h2>

          <div className="form-group">
            <label className="form-label" htmlFor="set-email">
              Email Toko
            </label>
            <input
              id="set-email"
              name="email"
              type="email"
              className="form-input"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="set-wa">
                Nomor WhatsApp (tanpa +, contoh: 62812...)
              </label>
              <input
                id="set-wa"
                name="whatsapp"
                type="text"
                className="form-input"
                value={form.whatsapp}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="set-sms">
                Nomor SMS
              </label>
              <input
                id="set-sms"
                name="sms"
                type="text"
                className="form-input"
                value={form.sms}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="set-hours">
                Jam Layanan
              </label>
              <input
                id="set-hours"
                name="hours"
                type="text"
                className="form-input"
                value={form.hours}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="set-studio">
                Alamat Studio
              </label>
              <input
                id="set-studio"
                name="studio"
                type="text"
                className="form-input"
                value={form.studio}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label className="form-label" htmlFor="set-ig">
                Instagram URL
              </label>
              <input
                id="set-ig"
                name="instagram"
                type="url"
                className="form-input"
                value={form.instagram}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="set-tt">
                TikTok URL
              </label>
              <input
                id="set-tt"
                name="tiktok"
                type="url"
                className="form-input"
                value={form.tiktok}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="set-pin">
                Pinterest URL
              </label>
              <input
                id="set-pin"
                name="pinterest"
                type="url"
                className="form-input"
                value={form.pinterest}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="admin-form-card">
          <h2 className="checkout-section-title">Tampilan &amp; Banner Promo</h2>

          <div className="form-group">
            <label className="form-label" htmlFor="set-brand">
              Nama Brand
            </label>
            <input
              id="set-brand"
              name="brandName"
              type="text"
              className="form-input"
              value={form.brandName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="set-hero-title">
              Custom Headline Hero (kosongkan untuk default ID/EN)
            </label>
            <input
              id="set-hero-title"
              name="heroTitle"
              type="text"
              className="form-input"
              placeholder="Glow Lembut, Setiap Hari."
              value={form.heroTitle}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="set-hero-tag">
              Custom Tagline Hero (kosongkan untuk default ID/EN)
            </label>
            <input
              id="set-hero-tag"
              name="heroTagline"
              type="text"
              className="form-input"
              value={form.heroTagline}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="set-about">
              Custom Teks About Us di Footer (kosongkan untuk default ID/EN)
            </label>
            <textarea
              id="set-about"
              name="aboutText"
              rows="3"
              className="form-input"
              value={form.aboutText}
              onChange={handleChange}
            />
          </div>

          <label className="admin-checkbox-row">
            <input
              type="checkbox"
              name="promoEnabled"
              checked={form.promoEnabled}
              onChange={handleChange}
            />
            <span>Aktifkan Banner Promo di atas Navbar</span>
          </label>

          {form.promoEnabled && (
            <div className="form-group">
              <label className="form-label" htmlFor="set-promo-text">
                Teks Banner Promo
              </label>
              <input
                id="set-promo-text"
                name="promoText"
                type="text"
                className="form-input"
                value={form.promoText}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="admin-form-actions">
            <button type="submit" className="admin-primary-btn">
              Simpan Semua Pengaturan
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
