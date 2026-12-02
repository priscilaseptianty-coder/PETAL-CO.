import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useStore } from "../context/StoreContext.jsx";

export default function ContactPage() {
  const { t } = useLanguage();
  const { settings } = useStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <main className="catalog-container">
      <div className="cart-page-header">
        <Link to="/" className="back-link">
          {t.contact.backHome}
        </Link>
        <h1 className="cart-page-title">{t.contact.title}</h1>
      </div>

      <div className="contact-layout">
        <section className="checkout-form-card">
          <span className="section-eyebrow">{t.contact.eyebrow}</span>
          <h2 className="checkout-section-title">{t.contact.subtitle}</h2>
          <p className="footer-text">{t.contact.desc}</p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <strong>Email</strong>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </div>
            <div className="contact-info-item">
              <strong>WhatsApp</strong>
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                +{settings.whatsapp}
              </a>
            </div>
            <div className="contact-info-item">
              <strong>SMS</strong>
              <a href={`sms:${settings.sms}`}>{settings.sms}</a>
            </div>
            <div className="contact-info-item">
              <strong>{t.contact.hours}</strong>
              <span>{settings.hours || t.contact.hoursValue}</span>
            </div>
            <div className="contact-info-item">
              <strong>{t.contact.studio}</strong>
              <span>{settings.studio}</span>
            </div>
          </div>
        </section>

        <section className="checkout-form-card">
          <h2 className="checkout-section-title">{t.contact.sendTitle}</h2>

          {submitted ? (
            <div className="contact-success-box">
              <p>{t.contact.sentMessage}</p>
              <button
                type="button"
                className="hero-cta"
                onClick={() => setSubmitted(false)}
              >
                {t.contact.sendAnother}
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder={t.contact.namePlaceholder}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="nama@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  className="form-input"
                  placeholder={t.contact.messagePlaceholder}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="checkout-submit-btn">
                {t.contact.sendBtn}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
