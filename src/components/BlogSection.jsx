import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getLocalizedArticle } from "../data/localizedContent.js";

export default function BlogSection() {
  const { lang, t } = useLanguage();
  const { articles } = useStore();

  return (
    <section id="blog" className="blog-section" aria-labelledby="blog-heading">
      <div className="section-header">
        <span className="section-eyebrow">{t.blog.eyebrow}</span>
        <h2 id="blog-heading" className="section-title">
          {t.blog.title}
        </h2>
      </div>

      <div className="blog-grid">
        {articles.map((rawArticle) => {
          const article = getLocalizedArticle(rawArticle, lang);
          return (
            <article key={article.id} className="blog-card">
              <div className="blog-card-meta">
                <span className="blog-card-tag">{article.category}</span>
                <span className="blog-card-time">{article.readTime}</span>
              </div>
              <h3 className="blog-card-title">
                <Link to={`/blog/${article.id}`} className="product-title-link">
                  {article.title}
                </Link>
              </h3>
              <p className="blog-card-excerpt">{article.excerpt}</p>
              <Link to={`/blog/${article.id}`} className="blog-read-btn">
                {t.blog.readArticle}
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
