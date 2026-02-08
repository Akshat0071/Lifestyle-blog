import { Link } from 'react-router-dom';
import { popularArticles } from '../../data/content';
import './PopularArticles.css';

const PopularArticles = () => {
  return (
    <section className="popular-articles section">
      <div className="container">
        <h2 className="popular-articles-title">Popular articles</h2>
        <div className="articles-grid">
          {popularArticles.map((article) => (
            <article key={article.id} className="article-card">
              <Link to={article.path} className="article-link">
                <div className="article-image-wrapper">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="article-image"
                  />
                  <div className="article-overlay"></div>
                </div>
                <div className="article-content">
                  <time className="article-date" dateTime={article.date}>
                    {article.date}
                  </time>
                  <h3 className="article-title">{article.title}</h3>
                  <p className="article-excerpt">{article.excerpt}</p>
                  <span className="article-read-more">Read more →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularArticles;
