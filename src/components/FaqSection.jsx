import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

const FAQ_ITEMS = {
  id: [
    {
      question: "Apakah produk skincare dan makeup aman untuk kulit sensitif?",
      answer:
        "Koleksi skincare kami dikurasi dengan bahan lembut seperti ceramide, panthenol, dan ekstrak oat. Kami tetap menyarankan patch-test jika kulitmu sangat sensitif.",
    },
    {
      question: "Apakah seluruh produk di PETAL & CO. 100% original?",
      answer:
        "Ya, semua produk skincare dan makeup dijamin 100% asli, baru, dan berasal langsung dari mitra resmi.",
    },
    {
      question: "Berapa lama estimasi pengiriman?",
      answer:
        "Pesanan dikemas dengan rapi dalam 1–2 hari kerja dan umumnya tiba dalam 2–5 hari kerja tergantung lokasi tujuan.",
    },
    {
      question: "Bagaimana kebijakan pengembalian & penukaran?",
      answer:
        "Kamu dapat mengajukan pengembalian atau penukaran dalam 14 hari sejak pesanan diterima selama produk masih tersegel dan belum dibuka.",
    },
  ],
  en: [
    {
      question: "Are all skincare and makeup products safe for sensitive skin?",
      answer:
        "Our skincare edit is curated with gentle, barrier-loving ingredients like ceramides, panthenol, and oat extract. We always recommend patch-testing new products if you have very reactive skin.",
    },
    {
      question: "Are all items at PETAL & CO. 100% authentic?",
      answer:
        "Yes, every skincare and makeup product is 100% authentic, freshly stocked, and sourced directly from official brand partners.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "Orders are packed with care within 1–2 business days and typically arrive within 2–5 business days depending on your location.",
    },
    {
      question: "What is your return & exchange policy?",
      answer:
        "You may request a return or exchange within 14 days of receiving your order as long as the product is unopened, sealed, and in its original packaging.",
    },
  ],
};

export default function FaqSection() {
  const { lang, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const items = FAQ_ITEMS[lang] || FAQ_ITEMS.en;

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
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question} className={`faq-item ${isOpen ? "open" : ""}`}>
              <button
                type="button"
                className="faq-question"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <span className="faq-toggle-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && <p className="faq-answer">{item.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
