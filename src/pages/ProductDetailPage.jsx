import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getLocalizedProduct } from "../data/localizedContent.js";

export default function ProductDetailPage({ onAddToCart }) {
  const { id } = useParams();
  const { lang, t, formatPrice } = useLanguage();
  const { products } = useStore();
  const rawProduct = products.find((item) => String(item.id) === id);
  const product = rawProduct ? getLocalizedProduct(rawProduct, lang) : null;

  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setQuantity(1);
    if (product) {
      const gallery =
        Array.isArray(product.images) && product.images.length > 0
          ? product.images
          : [product.thumbnail];
      setSelectedImage(gallery[0] || "");
    }
  }, [id, product]);

  if (!product) {
    return (
      <main className="catalog-container">
        <Link to="/" className="back-link">
          {t.product.backToCatalog}
        </Link>
        <div className="error-state" role="alert">
          <p>{t.product.notFound}</p>
        </div>
      </main>
    );
  }

  const {
    title,
    price,
    stock,
    thumbnail,
    images,
    category,
    rating,
    description,
    volume,
    skinType,
    ingredients,
    howToUse,
  } = product;
  const galleryImages =
    Array.isArray(images) && images.length > 0 ? images : [thumbnail];

  let stockLabel = `${t.product.available} (${stock} ${t.product.inStockSuffix})`;
  let badgeClass = "badge--available";

  if (stock === 0) {
    stockLabel = t.product.empty;
    badgeClass = "badge--empty";
  } else if (stock <= 5) {
    stockLabel = `${t.product.low} (${stock} ${t.product.leftSuffix})`;
    badgeClass = "badge--low";
  }

  return (
    <main className="catalog-container">
      <Link to="/" className="back-link">
        {t.product.backToCatalog}
      </Link>

      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-image-wrap">
            <img
              className="detail-main-image"
              src={selectedImage || galleryImages[0]}
              alt={title}
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="detail-thumbnails" role="list">
              {galleryImages.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={`detail-thumb-btn ${
                    selectedImage === imgUrl ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(imgUrl)}
                  aria-label={`Lihat foto ${index + 1}`}
                >
                  <img
                    className="detail-thumb-img"
                    src={imgUrl}
                    alt={`${title} ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-buy-box">
          <span className="product-category">{category}</span>
          <h1 className="detail-title">{title}</h1>

          <div className="detail-rating-row">
            <span className="product-rating" aria-label={`Rating ${rating}`}>
              <svg
                className="star-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {rating}
            </span>
            <span className={`badge ${badgeClass}`}>{stockLabel}</span>
          </div>

          <p className="detail-price">{formatPrice(price)}</p>
          <p className="detail-description">{description}</p>

          {(volume || skinType || ingredients || howToUse) && (
            <div className="detail-specs-card">
              {volume && (
                <div className="detail-spec-item">
                  <span className="detail-spec-label">
                    {t.product.volumeLabel}
                  </span>
                  <p className="detail-spec-value">{volume}</p>
                </div>
              )}
              {skinType && (
                <div className="detail-spec-item">
                  <span className="detail-spec-label">
                    {t.product.skinTypeLabel}
                  </span>
                  <p className="detail-spec-value">{skinType}</p>
                </div>
              )}
              {ingredients && (
                <div className="detail-spec-item">
                  <span className="detail-spec-label">
                    {t.product.ingredientsLabel}
                  </span>
                  <p className="detail-spec-value">{ingredients}</p>
                </div>
              )}
              {howToUse && (
                <div className="detail-spec-item">
                  <span className="detail-spec-label">
                    {t.product.howToUseLabel}
                  </span>
                  <p className="detail-spec-value">{howToUse}</p>
                </div>
              )}
            </div>
          )}

          <div className="detail-actions">
            <div className="qty-stepper" aria-label="Quantity selector">
              <button
                type="button"
                className="qty-stepper-btn"
                disabled={stock === 0 || quantity <= 1}
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="qty-stepper-value">
                {stock === 0 ? 0 : quantity}
              </span>
              <button
                type="button"
                className="qty-stepper-btn"
                disabled={stock === 0 || quantity >= stock}
                onClick={() => setQuantity((prev) => Math.min(stock, prev + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="detail-add-btn"
              disabled={stock === 0}
              onClick={() => onAddToCart(product, quantity)}
            >
              {stock === 0 ? t.product.outOfStock : t.product.addToCartFull}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
