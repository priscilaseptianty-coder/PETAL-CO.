import { useLanguage } from "../context/LanguageContext.jsx";
import { useStore } from "../context/StoreContext.jsx";

export default function Testimonials() {
  const { lang, t } = useLanguage();
  const { testimonials } = useStore();
  const langKey = lang.charAt(0).toUpperCase() + lang.slice(1);

  return (
    <section
      id="testimonials"
      className="testimonial-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="section-header">
        <span className="section-eyebrow">{t.testimonials.eyebrow}</span>
        <h2 id="testimonials-heading" className="section-title">
          {t.testimonials.title}
        </h2>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((item) => {
          const quote =
            item[`quote${langKey}`] || item.quoteEn || item.quoteId;
          return (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <svg
                    key={idx}
                    className="star-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="testimonial-quote">“{quote}”</p>
              <div className="testimonial-author">
                <strong className="testimonial-name">{item.name}</strong>
                <span className="testimonial-item">{item.item}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
