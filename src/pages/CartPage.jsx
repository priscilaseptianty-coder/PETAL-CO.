import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getLocalizedProduct } from "../data/localizedContent.js";

export default function CartPage({ cart, onUpdateQty, onRemove }) {
  const { lang, t, formatPrice } = useLanguage();

  if (cart.length === 0) {
    return (
      <main className="catalog-container">
        <div className="cart-page-empty">
          <svg
            className="cart-empty-illustration"
            width="72"
            height="72"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <h1 className="cart-empty-title">{t.cart.emptyTitle}</h1>
          <p className="cart-empty-subtitle">{t.cart.emptySubtitle}</p>
          <Link to="/" className="cart-empty-cta">
            {t.cart.startShopping}
          </Link>
        </div>
      </main>
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <main className="catalog-container">
      <div className="cart-page-header">
        <Link to="/" className="back-link">
          {t.cart.continueShopping}
        </Link>
        <h1 className="cart-page-title">{t.cart.title}</h1>
      </div>

      <div className="cart-layout">
        <ul className="cart-page-list">
          {cart.map((rawItem) => {
            const item = getLocalizedProduct(rawItem, lang);
            const itemSubtotal = item.price * item.quantity;
            return (
              <li key={item.id} className="cart-item">
                <img
                  className="cart-page-item-img"
                  src={item.thumbnail}
                  alt={item.title}
                />

                <div className="cart-page-item-info">
                  <span className="product-category">{item.category}</span>
                  <Link
                    to={`/product/${item.id}`}
                    className="cart-page-item-title"
                  >
                    {item.title}
                  </Link>
                  <p className="cart-page-item-unit">
                    {formatPrice(item.price)} {t.cart.perItem}
                  </p>
                </div>

                <div className="qty-stepper" aria-label={`Kuantitas ${item.title}`}>
                  <button
                    type="button"
                    className="qty-stepper-btn"
                    onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                    aria-label={`Kurangi ${item.title}`}
                  >
                    −
                  </button>
                  <span className="qty-stepper-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-stepper-btn"
                    disabled={item.stock !== undefined && item.quantity >= item.stock}
                    onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                    aria-label={`Tambah ${item.title}`}
                  >
                    +
                  </button>
                </div>

                <p className="cart-page-item-subtotal">
                  {formatPrice(itemSubtotal, { decimals: true })}
                </p>

                <button
                  type="button"
                  className="cart-trash-btn"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  <svg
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
                    <path d="M3 6h18" />
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>

        <aside className="order-summary-card" aria-label={t.cart.summaryTitle}>
          <h2 className="order-summary-title">{t.cart.summaryTitle}</h2>

          <div className="summary-rows">
            <div className="summary-row">
              <span>{t.cart.subtotal}</span>
              <span>{formatPrice(subtotal, { decimals: true })}</span>
            </div>
            <div className="summary-row">
              <span>{t.cart.tax}</span>
              <span>{formatPrice(tax, { decimals: true })}</span>
            </div>
            <div className="summary-row">
              <span>{t.cart.shipping}</span>
              <span className="summary-free">{t.cart.free}</span>
            </div>
          </div>

          <div className="summary-total">
            <span>{t.cart.total}</span>
            <strong>{formatPrice(total, { decimals: true })}</strong>
          </div>

          <Link to="/checkout" className="checkout-cta-btn">
            {t.cart.proceedCheckout}
          </Link>
        </aside>
      </div>
    </main>
  );
}
