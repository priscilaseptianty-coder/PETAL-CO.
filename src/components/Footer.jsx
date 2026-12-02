import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useStore } from "../context/StoreContext.jsx";

export default function Footer() {
  const { t } = useLanguage();
  const { settings } = useStore();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div id="about-us" className="footer-col">
            <h3 className="footer-heading">{t.footer.aboutHeading}</h3>
            <p className="footer-text">
              {settings.aboutText || t.footer.aboutText}
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">{t.footer.careHeading}</h3>
            <ul className="footer-links">
              <li>
                <Link to="/faq">{t.footer.faq}</Link>
              </li>
              <li>
                <a href="#shipping">{t.footer.shipping}</a>
              </li>
              <li>
                <a href="#returns">{t.footer.returns}</a>
              </li>
            </ul>
          </div>

          <div id="contact" className="footer-col">
            <h3 className="footer-heading">{t.footer.contactHeading}</h3>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp (+{settings.whatsapp})
                </a>
              </li>
              <li>
                <a href={`sms:${settings.sms}`}>SMS ({settings.sms})</a>
              </li>
              <li>
                <Link to="/contact">{t.footer.contactUs}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">{t.footer.followHeading}</h3>
            <ul className="footer-links">
              <li>
                <a href={settings.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={settings.tiktok} target="_blank" rel="noreferrer">
                  TikTok
                </a>
              </li>
              <li>
                <a href={settings.pinterest} target="_blank" rel="noreferrer">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
