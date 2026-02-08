import { useState } from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../../data/content';
import './Articles.css';

const Articles = () => {
  const [activeTab, setActiveTab] = useState('new');

  return (
    <section className="articles section">
      <div className="container">
        <div className="articles-header">
          <h2 className="articles-title">New articles</h2>
          <div className="articles-tabs">
            <button
              className={`articles-tab ${activeTab === 'new' ? 'active' : ''}`}
              onClick={() => setActiveTab('new')}
            >
              New articles
            </button>
            <button
              className={`articles-tab ${activeTab === 'popular' ? 'active' : ''}`}
              onClick={() => setActiveTab('popular')}
            >
              Popular articles
            </button>
          </div>
        </div>
        <div className="articles-grid">
          {articles.map((article) => (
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

export default Articles;
