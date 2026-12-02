import { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getLocalizedProduct } from "../data/localizedContent.js";
import ProductCard from "../components/ProductCard.jsx";
import BlogSection from "../components/BlogSection.jsx";
import Testimonials from "../components/Testimonials.jsx";
import FaqSection from "../components/FaqSection.jsx";

export default function HomePage({
  onAddToCart,
  selectedCategory: externalCategory,
  onSelectCategory: externalSetCategory,
}) {
  const { lang, t } = useLanguage();
  const { products, settings } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [internalCategory, setInternalCategory] = useState("all");
  const [heroIndex, setHeroIndex] = useState(0);

  const selectedCategory =
    externalCategory !== undefined ? externalCategory : internalCategory;
  const setSelectedCategory = externalSetCategory || setInternalCategory;

  const heroProducts = products.slice(0, 6);
  const rawFeatured =
    heroProducts.length > 0
      ? heroProducts[heroIndex % heroProducts.length]
      : null;
  const featuredProduct = rawFeatured
    ? getLocalizedProduct(rawFeatured, lang)
    : null;

  useEffect(() => {
    if (heroProducts.length <= 1) return;

    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroProducts.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [heroProducts.length]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const localized = getLocalizedProduct(product, lang);
    const matchesSearch =
      product.title.toLowerCase().includes(normalizedQuery) ||
      localized.title.toLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  function handleExploreClick() {
    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <main className="catalog-container">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-eyebrow">{t.hero.eyebrow}</span>
          <h1 className="hero-title">{settings.heroTitle || t.hero.title}</h1>
          <p className="hero-tagline">
            {settings.heroTagline || t.hero.tagline}
          </p>
          <button
            type="button"
            className="hero-cta"
            onClick={handleExploreClick}
          >
            {t.hero.cta}
          </button>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-card">
            <div className="hero-petal-circle hero-petal-circle--lg" />
            <div className="hero-petal-circle hero-petal-circle--sm" />

            {featuredProduct ? (
              <div key={featuredProduct.id} className="hero-showcase">
                <div className="hero-showcase-img-wrap">
                  <img
                    className="hero-showcase-img"
                    src={featuredProduct.thumbnail}
                    alt={featuredProduct.title}
                  />
                </div>
                <div className="hero-showcase-caption">
                  <span className="hero-visual-tag">
                    {featuredProduct.category}
                  </span>
                  <p className="hero-showcase-title">
                    {featuredProduct.title}
                  </p>
                </div>
              </div>
            ) : (
              <div className="hero-visual-inner">
                <span className="hero-visual-tag">{t.hero.curated}</span>
                <p className="hero-visual-quote">{t.hero.quote}</p>
              </div>
            )}

            {heroProducts.length > 1 && (
              <div
                className="hero-dots"
                aria-label="Navigasi gambar produk unggulan"
              >
                {heroProducts.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`hero-dot ${
                      idx === heroIndex % heroProducts.length ? "active" : ""
                    }`}
                    onClick={() => setHeroIndex(idx)}
                    aria-label={`Tampilkan ${item.title}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="intro-section" aria-labelledby="intro-heading">
        <div className="intro-header">
          <span className="section-eyebrow">{t.intro.eyebrow}</span>
          <h2 id="intro-heading" className="intro-title">
            {t.intro.title}
          </h2>
          <p className="intro-description">{t.intro.description}</p>
        </div>

        <div className="intro-highlights">
          <button
            type="button"
            className="intro-card"
            onClick={() => {
              setSelectedCategory("skincare");
              handleExploreClick();
            }}
          >
            <span className="intro-card-tag">{t.intro.card1Tag}</span>
            <h3 className="intro-card-title">{t.intro.card1Title}</h3>
            <p className="intro-card-text">{t.intro.card1Text}</p>
          </button>

          <button
            type="button"
            className="intro-card"
            onClick={() => {
              setSelectedCategory("makeup");
              handleExploreClick();
            }}
          >
            <span className="intro-card-tag">{t.intro.card2Tag}</span>
            <h3 className="intro-card-title">{t.intro.card2Title}</h3>
            <p className="intro-card-text">{t.intro.card2Text}</p>
          </button>

          <button
            type="button"
            className="intro-card"
            onClick={() => {
              setSelectedCategory("all");
              handleExploreClick();
            }}
          >
            <span className="intro-card-tag">{t.intro.card3Tag}</span>
            <h3 className="intro-card-title">{t.intro.card3Title}</h3>
            <p className="intro-card-text">{t.intro.card3Text}</p>
          </button>
        </div>
      </section>

      <BlogSection />

      <section id="catalog" className="catalog-section">
        <div className="toolbar" aria-label="Search products">
          <div className="search-box">
            <svg
              className="search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder={t.catalog.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={t.catalog.searchPlaceholder}
            />
            {searchQuery !== "" && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {selectedCategory !== "all" && (
            <div className="active-collection-bar">
              <span className="active-collection-label">
                {t.catalog.collection}: <strong>{selectedCategory}</strong>
              </span>
              <button
                type="button"
                className="reset-collection-btn"
                onClick={() => setSelectedCategory("all")}
              >
                {t.catalog.showAll}
              </button>
            </div>
          )}
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <p>{t.catalog.emptyProducts}</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="search-empty-state">
            <p>{t.catalog.emptySearch}</p>
          </div>
        ) : (
          <ul className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </ul>
        )}
      </section>

      <Testimonials />
      <FaqSection />
    </main>
  );
}
