import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useStore } from "../context/StoreContext.jsx";

export default function FaqSection() {
  const { lang, t } = useLanguage();
  const { faqs } = useStore();
  const [openIndex, setOpenIndex] = useState(0);
  const langKey = lang.charAt(0).toUpperCase() + lang.slice(1);

  function handleToggle(index) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-heading">
      <div className="section-header">
        <span className="section-eyebrow">{t.faq.eyebrow}</span>
        <h2 id="faq-heading" className="section-title">
          {t.faq.title}
        </h2>
      </div>

      <div className="faq-list">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;
          const question =
            item[`question${langKey}`] || item.questionEn || item.questionId;
          const answer =
            item[`answer${langKey}`] || item.answerEn || item.answerId;
          return (
            <div key={item.id} className={`faq-item ${isOpen ? "open" : ""}`}>
              <button
                type="button"
                className="faq-question"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
              >
                <span>{question}</span>
                <span className="faq-toggle-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && <p className="faq-answer">{answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
