import { useLanguage } from "../context/LanguageContext.jsx";

const TESTIMONIALS = {
  id: [
    {
      id: 1,
      name: "Clarissa M.",
      item: "Rosewater Barrier Hydrating Serum",
      quote:
        "Kulit sensitifku langsung lebih tenang dalam seminggu. Cepat meresap dan bikin wajah terasa kenyal sebelum pakai makeup.",
    },
    {
      id: 2,
      name: "Nadia K.",
      item: "Velvet Petal Soft Matte Lip Tint",
      quote:
        "Warnanya dusty rose yang cantik banget dan ringan di bibir—selalu jadi andalanku setiap pagi.",
    },
    {
      id: 3,
      name: "Sienna R.",
      item: "Dewy Silk Cushion Foundation",
      quote:
        "Hasilnya seperti kulit asli yang sehat dan glowing tanpa terasa berat. Butik skincare & makeup favoritku!",
    },
  ],
  en: [
    {
      id: 1,
      name: "Clarissa M.",
      item: "Rosewater Barrier Hydrating Serum",
      quote:
        "My sensitive skin calmed down within a week. It absorbs cleanly and leaves such a soft, healthy bounce under makeup.",
    },
    {
      id: 2,
      name: "Nadia K.",
      item: "Velvet Petal Soft Matte Lip Tint",
      quote:
        "The shade is the prettiest dusty rose and feels weightless on the lips—I reach for it every single morning.",
    },
    {
      id: 3,
      name: "Sienna R.",
      item: "Dewy Silk Cushion Foundation",
      quote:
        "Looks just like fresh skin with zero cakiness. Truly my favorite skincare-meets-makeup boutique!",
    },
  ],
};

export default function Testimonials() {
  const { lang, t } = useLanguage();
  const items = TESTIMONIALS[lang] || TESTIMONIALS.en;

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
        {items.map((item) => (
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
            <p className="testimonial-quote">“{item.quote}”</p>
            <div className="testimonial-author">
              <strong className="testimonial-name">{item.name}</strong>
              <span className="testimonial-item">{item.item}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
