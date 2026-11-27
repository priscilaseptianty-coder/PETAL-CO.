import { useEffect } from "react";

const NAV_CATEGORIES = [
  { label: "All Products", value: "all" },
  { label: "Beauty", value: "beauty" },
  { label: "Fragrances", value: "fragrances" },
  { label: "Furniture", value: "furniture" },
];

export default function NavDrawer({
  isOpen,
  selectedCategory,
  onSelectCategory,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  function handleCategoryClick(categoryValue) {
    onSelectCategory(categoryValue);
    onClose();
    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleSectionLink(sectionId) {
    onClose();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div
      className={`drawer-overlay ${isOpen ? "open" : ""}`}
      onClick={onClose}
      aria-hidden={!isOpen}
    >
      <nav
        className={`nav-drawer ${isOpen ? "open" : ""}`}
        onClick={(e) => e.stopPropagation()}
        aria-label="Collection navigation"
      >
        <div className="nav-drawer-header">
          <span className="nav-drawer-eyebrow">EXPLORE OUR COLLECTION</span>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            ✕
          </button>
        </div>

        <ul className="nav-drawer-list">
          {NAV_CATEGORIES.map((item) => (
            <li key={item.value}>
              <button
                type="button"
                className={`nav-drawer-link ${
                  selectedCategory === item.value ? "active" : ""
                }`}
                onClick={() => handleCategoryClick(item.value)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-drawer-divider" />

        <ul className="nav-drawer-list">
          <li>
            <button
              type="button"
              className="nav-drawer-link"
              onClick={() => handleSectionLink("about-us")}
            >
              About Us
            </button>
          </li>
          <li>
            <button
              type="button"
              className="nav-drawer-link"
              onClick={() => handleSectionLink("contact")}
            >
              Contact
            </button>
          </li>
        </ul>

        <div className="nav-drawer-footer">
          <p className="nav-drawer-brand">PETAL &amp; CO.</p>
          <p className="nav-drawer-tagline">A Little Store for Lovely Things</p>
        </div>
      </nav>
    </div>
  );
}
