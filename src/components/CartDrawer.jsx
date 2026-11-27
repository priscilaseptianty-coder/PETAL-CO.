export default function CartDrawer({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
}) {
  if (!isOpen) return null;

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Keranjang belanja"
      >
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">Keranjang Belanja</h2>
          <button
            type="button"
            className="cart-close-btn"
            onClick={onClose}
            aria-label="Tutup keranjang"
          >
            ✕
          </button>
        </div>

        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <p className="cart-empty">Keranjang belanja masih kosong.</p>
          ) : (
            <ul className="cart-items">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    className="cart-item-img"
                    src={item.thumbnail}
                    alt={item.title}
                  />
                  <div className="cart-item-info">
                    <p className="cart-item-title">{item.title}</p>
                    <p className="cart-item-price">${item.price}</p>
                  </div>
                  <div className="cart-qty-controls">
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label={`Kurangi ${item.title}`}
                    >
                      -
                    </button>
                    <span className="cart-qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-qty-btn"
                      disabled={item.quantity >= item.stock}
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label={`Tambah ${item.title}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
        )}
      </aside>
    </div>
  );
}
