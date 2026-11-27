import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { BLOG_ARTICLES } from "../data/blogArticles.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function ArticleDetailPage() {
  const { id } = useParams();
  const { t } = useLanguage();
  const article = BLOG_ARTICLES.find((item) => String(item.id) === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!article) {
    return (
      <main className="catalog-container">
        <Link to="/" className="back-link">
          {t.blog.backHome}
        </Link>
        <div className="error-state" role="alert">
          <p>{t.blog.notFound}</p>
        </div>
      </main>
    );
  }

  const otherArticles = BLOG_ARTICLES.filter((item) => item.id !== article.id);

  return (
    <main className="catalog-container">
      <div className="article-page-wrap">
        <Link to="/" className="back-link">
          {t.blog.backHome}
        </Link>

        <article className="article-detail-card">
          <div className="blog-card-meta">
            <span className="blog-card-tag">{article.category}</span>
            <span className="blog-card-time">{article.readTime}</span>
          </div>

          <h1 className="article-detail-title">{article.title}</h1>
          <p className="blog-modal-byline">
            {t.blog.by} {article.author} · {article.date}
          </p>

          <div className="blog-modal-paragraphs">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="blog-modal-body">
                {paragraph}
              </p>
            ))}
          </div>

          {article.tips && (
            <div className="blog-modal-tips">
              <strong className="blog-tips-heading">{t.blog.notesTitle}</strong>
              <ul className="blog-tips-list">
                {article.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </article>

        <section className="article-related" aria-label={t.blog.moreArticles}>
          <h2 className="article-related-heading">{t.blog.moreArticles}</h2>
          <div className="article-related-grid">
            {otherArticles.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.id}`}
                className="article-related-card"
              >
                <span className="blog-card-tag">{item.category}</span>
                <h3 className="article-related-title">{item.title}</h3>
                <span className="blog-read-btn">{t.blog.readArticle}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
