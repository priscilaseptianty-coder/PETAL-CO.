import { useState, useEffect } from "react";

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const { title, price, stock, thumbnail, images, category, rating, description } =
    product;
  const displayImage = (images && images[0]) || thumbnail;

  let stockLabel = `Tersedia (${stock} in stock)`;
  let badgeClass = "badge--available";

  if (stock === 0) {
    stockLabel = "Habis";
    badgeClass = "badge--empty";
  } else if (stock <= 5) {
    stockLabel = `Menipis (${stock} left)`;
    badgeClass = "badge--low";
  }

  function handleAdd() {
    if (stock === 0) return;
    onAddToCart(product, quantity);
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close product detail"
        >
          ✕
        </button>

        <div className="modal-grid">
          <div className="modal-image-wrap">
            <img className="modal-image" src={displayImage} alt={title} />
          </div>

          <div className="modal-details">
            <span className="product-category">{category}</span>
            <h2 id="modal-product-title" className="modal-title">
              {title}
            </h2>

            <div className="modal-price-rating">
              <p className="modal-price">${price}</p>
              <span className="product-rating" aria-label={`Rating ${rating}`}>
                <svg
                  className="star-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                {rating}
              </span>
            </div>

            <span className={`badge ${badgeClass}`}>{stockLabel}</span>

            <p className="modal-description">{description}</p>

            <div className="modal-actions">
              <div className="modal-qty-selector" aria-label="Quantity selector">
                <button
                  type="button"
                  className="qty-btn"
                  disabled={stock === 0 || quantity <= 1}
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="qty-value">{stock === 0 ? 0 : quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  disabled={stock === 0 || quantity >= stock}
                  onClick={() =>
                    setQuantity((prev) => Math.min(stock, prev + 1))
                  }
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="modal-add-btn"
                disabled={stock === 0}
                onClick={handleAdd}
              >
                {stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
