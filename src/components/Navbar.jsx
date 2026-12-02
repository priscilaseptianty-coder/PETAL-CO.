import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Navbar({ brandName = "PETAL & CO.", cartCount }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();

  function handleSectionNav(sectionId) {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          {brandName}
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          <Link
            to="/"
            className="navbar-link-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {t.nav.home}
          </Link>
          <button
            type="button"
            className="navbar-link-btn"
            onClick={() => handleSectionNav("about-us")}
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            className="navbar-link-btn"
            onClick={() => handleSectionNav("blog")}
          >
            {t.nav.blog}
          </button>
          <button
            type="button"
            className="navbar-link-btn"
            onClick={() => handleSectionNav("catalog")}
          >
            {t.nav.products}
          </button>
          <button
            type="button"
            className="navbar-link-btn"
            onClick={() => handleSectionNav("testimonials")}
          >
            {t.nav.testimonial}
          </button>
          <Link to="/faq" className="navbar-link-btn">
            {t.nav.faq}
          </Link>
          <Link to="/contact" className="navbar-link-btn">
            {t.nav.contacts}
          </Link>
        </nav>

        <div className="navbar-actions">
          <div className="lang-switcher" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`lang-btn ${lang === "id" ? "active" : ""}`}
              onClick={() => setLang("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === "en" ? "active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === "kr" ? "active" : ""}`}
              onClick={() => setLang("kr")}
            >
              KR
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === "jp" ? "active" : ""}`}
              onClick={() => setLang("jp")}
            >
              JP
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === "zh" ? "active" : ""}`}
              onClick={() => setLang("zh")}
            >
              CN
            </button>
          </div>

          <Link
            to="/cart"
            className="cart-button"
            aria-label={`Shopping bag, ${cartCount} items`}
          >
            <svg
              className="cart-icon"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="cart-badge">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
