import { Link } from "react-router-dom";
import FaqSection from "../components/FaqSection.jsx";

export default function FaqPage() {
  return (
    <main className="catalog-container">
      <div className="cart-page-header">
        <Link to="/" className="back-link">
          ← Kembali ke Beranda
        </Link>
      </div>
      <FaqSection />
    </main>
  );
}
