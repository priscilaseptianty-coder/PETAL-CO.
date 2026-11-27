import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import FloatingQuickActions from "./components/FloatingQuickActions.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import ArticleDetailPage from "./pages/ArticleDetailPage.jsx";

function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product, quantity = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => {
          if (item.id !== product.id) return item;
          const maxQty =
            item.stock !== undefined ? item.stock : item.quantity + quantity;
          return {
            ...item,
            quantity: Math.min(maxQty, item.quantity + quantity),
          };
        });
      }
      const initialQty =
        product.stock !== undefined
          ? Math.min(product.stock, quantity)
          : quantity;
      return [...prev, { ...product, quantity: initialQty }];
    });
  }

  function updateQuantity(productId, newQty) {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        const clampedQty =
          item.stock !== undefined ? Math.min(item.stock, newQty) : newQty;
        return { ...item, quantity: clampedQty };
      })
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="page-shell">
        <Navbar brandName="PETAL & CO." cartCount={cartCount} />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onAddToCart={addToCart}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            }
          />
          <Route
            path="/product/:id"
            element={<ProductDetailPage onAddToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                onUpdateQty={updateQuantity}
                onRemove={removeFromCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={<CheckoutPage cart={cart} onClearCart={clearCart} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/blog/:id" element={<ArticleDetailPage />} />
        </Routes>

        <FloatingQuickActions />
        <Footer />
      </div>
    </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
