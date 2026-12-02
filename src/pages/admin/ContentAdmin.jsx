import { useState } from "react";
import { useStore } from "../../context/StoreContext.jsx";

const EMPTY_FAQ = {
  questionId: "",
  answerId: "",
  questionEn: "",
  answerEn: "",
};

const EMPTY_TESTI = {
  name: "",
  item: "",
  quoteId: "",
  quoteEn: "",
};

export default function ContentAdmin() {
  const {
    faqs,
    addFaq,
    updateFaq,
    deleteFaq,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
  } = useStore();

  const [faqForm, setFaqForm] = useState(EMPTY_FAQ);
  const [editingFaqId, setEditingFaqId] = useState(null);

  const [testiForm, setTestiForm] = useState(EMPTY_TESTI);
  const [editingTestiId, setEditingTestiId] = useState(null);

  function handleFaqSubmit(e) {
    e.preventDefault();
    const payload = {
      questionId: faqForm.questionId.trim(),
      answerId: faqForm.answerId.trim(),
      questionEn: faqForm.questionEn.trim() || faqForm.questionId.trim(),
      answerEn: faqForm.answerEn.trim() || faqForm.answerId.trim(),
    };
    if (editingFaqId !== null) {
      updateFaq(editingFaqId, payload);
    } else {
      addFaq(payload);
    }
    setFaqForm(EMPTY_FAQ);
    setEditingFaqId(null);
  }

  function startEditFaq(item) {
    setEditingFaqId(item.id);
    setFaqForm({
      questionId: item.questionId || "",
      answerId: item.answerId || "",
      questionEn: item.questionEn || "",
      answerEn: item.answerEn || "",
    });
  }

  function handleTestiSubmit(e) {
    e.preventDefault();
    const payload = {
      name: testiForm.name.trim(),
      item: testiForm.item.trim(),
      quoteId: testiForm.quoteId.trim(),
      quoteEn: testiForm.quoteEn.trim() || testiForm.quoteId.trim(),
    };
    if (editingTestiId !== null) {
      updateTestimonial(editingTestiId, payload);
    } else {
      addTestimonial(payload);
    }
    setTestiForm(EMPTY_TESTI);
    setEditingTestiId(null);
  }

  function startEditTesti(item) {
    setEditingTestiId(item.id);
    setTestiForm({
      name: item.name || "",
      item: item.item || "",
      quoteId: item.quoteId || "",
      quoteEn: item.quoteEn || "",
    });
  }

  return (
    <section className="admin-page">
      <h1 className="admin-page-title">Manajemen FAQ &amp; Testimoni</h1>
      <p className="admin-page-subtitle">
        Kelola pertanyaan FAQ (ID/EN) dan ulasan pelanggan yang tampil di toko.
      </p>

      {/* FAQ Section */}
      <div className="admin-content-block">
        <h2 className="checkout-section-title">Daftar FAQ</h2>

        <form className="admin-form-card" onSubmit={handleFaqSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="faq-qid">
                Pertanyaan (Indonesia)
              </label>
              <input
                id="faq-qid"
                type="text"
                className="form-input"
                value={faqForm.questionId}
                onChange={(e) =>
                  setFaqForm((p) => ({ ...p, questionId: e.target.value }))
                }
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="faq-qen">
                Question (English)
              </label>
              <input
                id="faq-qen"
                type="text"
                className="form-input"
                value={faqForm.questionEn}
                onChange={(e) =>
                  setFaqForm((p) => ({ ...p, questionEn: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="faq-aid">
                Jawaban (Indonesia)
              </label>
              <textarea
                id="faq-aid"
                rows="2"
                className="form-input"
                value={faqForm.answerId}
                onChange={(e) =>
                  setFaqForm((p) => ({ ...p, answerId: e.target.value }))
                }
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="faq-aen">
                Answer (English)
              </label>
              <textarea
                id="faq-aen"
                rows="2"
                className="form-input"
                value={faqForm.answerEn}
                onChange={(e) =>
                  setFaqForm((p) => ({ ...p, answerEn: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="admin-primary-btn">
              {editingFaqId !== null ? "Simpan FAQ" : "+ Tambah FAQ"}
            </button>
            {editingFaqId !== null && (
              <button
                type="button"
                className="admin-secondary-btn"
                onClick={() => {
                  setEditingFaqId(null);
                  setFaqForm(EMPTY_FAQ);
                }}
              >
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="admin-cards-list">
          {faqs.map((faq) => (
            <div key={faq.id} className="admin-item-card">
              <div className="admin-item-card-main">
                <h3 className="admin-item-card-title">{faq.questionId}</h3>
                <p className="admin-item-card-desc">{faq.answerId}</p>
              </div>
              <div className="admin-row-actions">
                <button
                  type="button"
                  className="admin-secondary-btn"
                  onClick={() => startEditFaq(faq)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="admin-danger-btn"
                  onClick={() => deleteFaq(faq.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="admin-content-block">
        <h2 className="checkout-section-title">Daftar Testimoni</h2>

        <form className="admin-form-card" onSubmit={handleTestiSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="testi-name">
                Nama Pelanggan
              </label>
              <input
                id="testi-name"
                type="text"
                className="form-input"
                value={testiForm.name}
                onChange={(e) =>
                  setTestiForm((p) => ({ ...p, name: e.target.value }))
                }
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="testi-item">
                Produk yang Dibeli
              </label>
              <input
                id="testi-item"
                type="text"
                className="form-input"
                value={testiForm.item}
                onChange={(e) =>
                  setTestiForm((p) => ({ ...p, item: e.target.value }))
                }
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="testi-qid">
                Ulasan (Indonesia)
              </label>
              <textarea
                id="testi-qid"
                rows="2"
                className="form-input"
                value={testiForm.quoteId}
                onChange={(e) =>
                  setTestiForm((p) => ({ ...p, quoteId: e.target.value }))
                }
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="testi-qen">
                Review (English)
              </label>
              <textarea
                id="testi-qen"
                rows="2"
                className="form-input"
                value={testiForm.quoteEn}
                onChange={(e) =>
                  setTestiForm((p) => ({ ...p, quoteEn: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="admin-primary-btn">
              {editingTestiId !== null ? "Simpan Testimoni" : "+ Tambah Testimoni"}
            </button>
            {editingTestiId !== null && (
              <button
                type="button"
                className="admin-secondary-btn"
                onClick={() => {
                  setEditingTestiId(null);
                  setTestiForm(EMPTY_TESTI);
                }}
              >
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="admin-cards-list">
          {testimonials.map((item) => (
            <div key={item.id} className="admin-item-card">
              <div className="admin-item-card-main">
                <h3 className="admin-item-card-title">
                  {item.name} · <span className="admin-muted-id">{item.item}</span>
                </h3>
                <p className="admin-item-card-desc">“{item.quoteId}”</p>
              </div>
              <div className="admin-row-actions">
                <button
                  type="button"
                  className="admin-secondary-btn"
                  onClick={() => startEditTesti(item)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="admin-danger-btn"
                  onClick={() => deleteTestimonial(item.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
