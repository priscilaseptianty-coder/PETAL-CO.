import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function FloatingQuickActions() {
  const { settings } = useStore();
  const { t } = useLanguage();

  return (
    <div className="floating-actions" aria-label="Quick navigation">
      <a
        href={`https://wa.me/${settings.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="floating-action-btn"
        aria-label="Chat via WhatsApp"
      >
        <span className="floating-action-label">{t.floating.whatsapp}</span>
        <span className="floating-action-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </span>
      </a>

      <a
        href={`sms:${settings.sms}`}
        className="floating-action-btn"
        aria-label="Kirim SMS"
      >
        <span className="floating-action-label">SMS</span>
        <span className="floating-action-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 10h.01" />
            <path d="M12 10h.01" />
            <path d="M16 10h.01" />
          </svg>
        </span>
      </a>

      <Link
        to="/contact"
        className="floating-action-btn"
        aria-label="Email"
      >
        <span className="floating-action-label">{t.floating.email}</span>
        <span className="floating-action-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </span>
      </Link>

      <Link
        to="/faq"
        className="floating-action-btn"
        aria-label="Halaman FAQ"
      >
        <span className="floating-action-label">FAQ</span>
        <span className="floating-action-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
        </span>
      </Link>
    </div>
  );
}
