import { Link } from 'react-router-dom';
import { articles } from '../../data/content';


const Articles = () => {
  return (
    <section className="py-5xl bg-surface">
      <div className="max-w-[1400px] mx-auto px-5">
        <div className="mb-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-normal text-primary mb-3xl text-center">
            New articles
          </h2>
        </div>
        <div className="space-y-3xl">
          {Array.from({ length: Math.ceil(articles.length / 2) }, (_, rowIndex) => {
            const startIndex = rowIndex * 2;
            const rowArticles = articles.slice(startIndex, startIndex + 2);

            return (
              <div key={rowIndex}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3xl gap-y-0 mb-3xl">
                  {rowArticles.map((article) => (
                    <article key={article.id} className="overflow-hidden">
                      <Link to={article.path} className="block no-underline">
                        <div className="relative w-full overflow-hidden mb-lg" style={{ paddingBottom: '66.67%' }}>
                          <img
                            src={article.image}
                            alt={article.title}
                            className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-slow hover:scale-105"
                          />
                        </div>
                        <div>
                          <time className="block font-primary text-xs text-text-tertiary uppercase tracking-wide mb-sm">
                            {article.date}
                          </time>
                          <h3 className="font-heading text-xl md:text-2xl font-normal text-primary mb-md leading-tight">
                            {article.title}
                          </h3>
                          <p className="font-primary text-base text-text-primary leading-relaxed mb-lg">
                            {article.excerpt}
                          </p>
                          <span className="font-primary text-sm text-primary transition-colors duration-fast hover:text-primary-dark">
                            Read more →
                          </span>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
                {rowIndex < Math.ceil(articles.length / 2) - 1 && (
                  <hr className="border-t border-gray-200 mb-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Articles;
