import { useState, useEffect } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import "./App.css";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { StoreProvider, useStore } from "./context/StoreContext.jsx";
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
import { PageNotFound } from "./components/NotFound.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import ProtectedRoute from "./components/admin/ProtectedRoute.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Products from "./pages/admin/Products.jsx";
import ProductDetail from "./pages/admin/ProductDetail.jsx";
import BlogAdmin from "./pages/admin/BlogAdmin.jsx";
import ContentAdmin from "./pages/admin/ContentAdmin.jsx";
import Reports from "./pages/admin/Reports.jsx";
import Settings from "./pages/admin/Settings.jsx";
import AdminNotFound from "./pages/admin/AdminNotFound.jsx";

function StoreLayout({ cartCount }) {
  const { settings } = useStore();
  return (
    <div className="page-shell">
      {settings.promoEnabled && settings.promoText && (
        <div className="promo-banner">{settings.promoText}</div>
      )}
      <Navbar
        brandName={settings.brandName || "PETAL & CO."}
        cartCount={cartCount}
      />
      <Outlet />
      <FloatingQuickActions />
      <Footer />
    </div>
  );
}

const CART_STORAGE_KEY = "petal_cart_v1";

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // ignore storage read error
  }
  return [];
}

function App() {
  const [cart, setCart] = useState(loadInitialCart);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage write error
    }
  }, [cart]);
  const [isAdminAuth, setIsAdminAuth] = useState(
    () => sessionStorage.getItem("petal_admin_auth") === "true"
  );

  function handleAdminLogin() {
    sessionStorage.setItem("petal_admin_auth", "true");
    setIsAdminAuth(true);
  }

  function handleAdminLogout() {
    sessionStorage.removeItem("petal_admin_auth");
    setIsAdminAuth(false);
  }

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
      <StoreProvider>
        <Routes>
        <Route element={<StoreLayout cartCount={cartCount} />}>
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
          <Route path="*" element={<PageNotFound />} />
        </Route>

        <Route
          path="/admin/login"
          element={
            <AdminLogin
              isAuthenticated={isAdminAuth}
              onLogin={handleAdminLogin}
            />
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute isAuthenticated={isAdminAuth}>
              <AdminLayout onLogout={handleAdminLogout} />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="blog" element={<BlogAdmin />} />
          <Route path="content" element={<ContentAdmin />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<AdminNotFound />} />
        </Route>
      </Routes>
      </StoreProvider>
    </LanguageProvider>
  );
}

export default App;
