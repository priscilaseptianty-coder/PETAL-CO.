import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getLocalizedProduct } from "../data/localizedContent.js";

export default function ProductCard({ product, onAddToCart }) {
  const { lang, t, formatPrice } = useLanguage();
  const localized = getLocalizedProduct(product, lang);
  const { id, title, price, stock, thumbnail, category, rating, volume } =
    localized;

  let stockLabel = t.product.available;
  let badgeClass = "badge--available";

  if (stock === 0) {
    stockLabel = t.product.empty;
    badgeClass = "badge--empty";
  } else if (stock <= 5) {
    stockLabel = t.product.low;
    badgeClass = "badge--low";
  }

  return (
    <li className="product-card">
      <Link to={`/product/${id}`} className="product-image-wrap">
        <img className="product-image" src={thumbnail} alt={title} />
      </Link>

      <div className="product-body">
        <span className="product-category">
          {category}
          {volume ? ` · ${volume}` : ""}
        </span>
        <h2 className="product-title" title={title}>
          <Link to={`/product/${id}`} className="product-title-link">
            {title}
          </Link>
        </h2>

        <div className="product-meta">
          <p className="product-price">{formatPrice(price)}</p>
          <span className="product-rating" aria-label={`Rating ${rating}`}>
            <svg
              className="star-icon"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {rating}
          </span>
        </div>

        <div className="product-footer">
          <span className={`badge ${badgeClass}`}>{stockLabel}</span>
          <div className="product-card-actions">
            <Link to={`/product/${id}`} className="product-detail-link">
              {t.product.viewDetail}
            </Link>
            <button
              type="button"
              className="add-to-cart-btn"
              disabled={stock === 0}
              onClick={() => onAddToCart(product, 1)}
            >
              {t.product.addToCart}
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
