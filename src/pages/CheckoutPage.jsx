import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useStore } from "../context/StoreContext.jsx";
import { getLocalizedProduct } from "../data/localizedContent.js";

export default function CheckoutPage({ cart, onClearCart }) {
  const { lang, t, formatPrice } = useLanguage();
  const { recordOrder } = useStore();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const [shippingId, setShippingId] = useState("regular");
  const [paymentId, setPaymentId] = useState("va");
  const [orderSuccess, setOrderSuccess] = useState(null);

  const shippingOptions = [
    {
      id: "regular",
      label: `${t.checkout.shippingRegular} - ${formatPrice(0, { decimals: true })}`,
      cost: 0,
    },
    {
      id: "express",
      label: `${t.checkout.shippingExpress} - ${formatPrice(15, { decimals: true })}`,
      cost: 15,
    },
  ];

  const paymentOptions = [
    { id: "va", label: t.checkout.paymentVA },
    { id: "card", label: t.checkout.paymentCard },
    { id: "qris", label: t.checkout.paymentQRIS },
  ];

  if (orderSuccess) {
    return (
      <main className="catalog-container">
        <div className="success-invoice-card">
          <div className="success-icon-wrap" aria-hidden="true">
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>

          <span className="section-eyebrow">{t.checkout.confirmedEyebrow}</span>
          <h1 className="success-title">
            {t.checkout.thankYou}, {orderSuccess.customerName}!
          </h1>
          <p className="success-subtitle">{t.checkout.preparing}</p>

          <div className="invoice-meta">
            <div className="invoice-row">
              <span>{t.checkout.orderNumber}</span>
              <strong>{orderSuccess.orderId}</strong>
            </div>
            <div className="invoice-row">
              <span>{t.checkout.shippingMethod}</span>
              <span>{orderSuccess.shippingLabel}</span>
            </div>
            <div className="invoice-row">
              <span>{t.checkout.paymentMethod}</span>
              <span>{orderSuccess.paymentLabel}</span>
            </div>
          </div>

          <ul className="invoice-items">
            {orderSuccess.items.map((item) => (
              <li key={item.id} className="invoice-item-row">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <strong>
                  {formatPrice(item.price * item.quantity, { decimals: true })}
                </strong>
              </li>
            ))}
          </ul>

          <div className="invoice-total">
            <span>{t.checkout.totalPaid}</span>
            <strong>{formatPrice(orderSuccess.total, { decimals: true })}</strong>
          </div>

          <Link to="/" className="cart-empty-cta">
            {t.checkout.backHome}
          </Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="catalog-container">
        <div className="cart-page-empty">
          <h1 className="cart-empty-title">{t.checkout.emptyTitle}</h1>
          <p className="cart-empty-subtitle">{t.checkout.emptySubtitle}</p>
          <Link to="/" className="cart-empty-cta">
            {t.checkout.backToCatalog}
          </Link>
        </div>
      </main>
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const selectedShipping =
    shippingOptions.find((opt) => opt.id === shippingId) || shippingOptions[0];
  const selectedPayment =
    paymentOptions.find((opt) => opt.id === paymentId) || paymentOptions[0];
  const tax = subtotal * 0.1;
  const total = subtotal + selectedShipping.cost + tax;

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const createdOrder = {
      orderId: `ORD-2026-${randomNum}`,
      date: new Date().toISOString().slice(0, 10),
      customerName: formData.fullName.trim(),
      total,
      items: cart,
      shippingLabel: selectedShipping.label,
      paymentLabel: selectedPayment.label,
      status: "Diproses",
    };
    setOrderSuccess(createdOrder);
    recordOrder(createdOrder);
    onClearCart();
  }

  return (
    <main className="catalog-container">
      <div className="cart-page-header">
        <Link to="/cart" className="back-link">
          {t.checkout.backToCart}
        </Link>
        <h1 className="cart-page-title">{t.checkout.title}</h1>
      </div>

      <form className="checkout-grid" onSubmit={handleSubmit}>
        <div className="checkout-form-column">
          <section className="checkout-form-card">
            <h2 className="checkout-section-title">
              {t.checkout.contactSection}
            </h2>

            <div className="form-group">
              <label className="form-label" htmlFor="fullName">
                {t.checkout.fullName}
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className="form-input"
                placeholder={t.checkout.fullNamePlaceholder}
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                {t.checkout.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="nama@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="address">
                {t.checkout.address}
              </label>
              <textarea
                id="address"
                name="address"
                rows="3"
                className="form-input"
                placeholder={t.checkout.addressPlaceholder}
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="city">
                  {t.checkout.city}
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  className="form-input"
                  placeholder="Jakarta Selatan"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="postalCode">
                  {t.checkout.postalCode}
                </label>
                <input
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  className="form-input"
                  placeholder="12345"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          <section className="checkout-form-card">
            <h2 className="checkout-section-title">
              {t.checkout.shippingSection}
            </h2>
            <div className="radio-group">
              {shippingOptions.map((option) => (
                <label
                  key={option.id}
                  className={`radio-card ${
                    shippingId === option.id ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    value={option.id}
                    checked={shippingId === option.id}
                    onChange={() => setShippingId(option.id)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="checkout-form-card">
            <h2 className="checkout-section-title">
              {t.checkout.paymentSection}
            </h2>
            <div className="radio-group">
              {paymentOptions.map((option) => (
                <label
                  key={option.id}
                  className={`radio-card ${
                    paymentId === option.id ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.id}
                    checked={paymentId === option.id}
                    onChange={() => setPaymentId(option.id)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="order-summary-card" aria-label={t.cart.summaryTitle}>
          <h2 className="order-summary-title">{t.cart.summaryTitle}</h2>

          <ul className="checkout-items-list">
            {cart.map((rawItem) => {
              const item = getLocalizedProduct(rawItem, lang);
              return (
                <li key={item.id} className="checkout-summary-item">
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <strong>
                    {formatPrice(item.price * item.quantity, { decimals: true })}
                  </strong>
                </li>
              );
            })}
          </ul>

          <div className="summary-rows">
            <div className="summary-row">
              <span>{t.cart.subtotal}</span>
              <span>{formatPrice(subtotal, { decimals: true })}</span>
            </div>
            <div className="summary-row">
              <span>{t.checkout.shippingCost}</span>
              <span>{formatPrice(selectedShipping.cost, { decimals: true })}</span>
            </div>
            <div className="summary-row">
              <span>{t.checkout.tax}</span>
              <span>{formatPrice(tax, { decimals: true })}</span>
            </div>
          </div>

          <div className="summary-total">
            <span>{t.checkout.totalPayment}</span>
            <strong>{formatPrice(total, { decimals: true })}</strong>
          </div>

          <button type="submit" className="checkout-submit-btn">
            {t.checkout.payNow} {formatPrice(total, { decimals: true })}
          </button>
        </aside>
      </form>
    </main>
  );
}
