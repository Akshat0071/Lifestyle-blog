import React from 'react';

const PopularArticles = () => {
  const popularArticles = [
    {
      title: 'Fashionable solutions for small interiors',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio...',
      image: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=400&h=300&fit=crop'
    },
    {
      title: 'Creating a minimalist workspace',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio...',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop'
    },
    {
      title: 'Healthy morning routines',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio...',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop'
    }
  ];

  return (
    <section className="py-5xl bg-surface">
      <div className="max-w-container mx-auto px-8">
        <div className="mb-3xl">
          <h2 className="font-heading text-2xl md:text-3xl font-normal text-primary text-center uppercase tracking-wide">POPULAR ARTICLES</h2>
        </div>
        <div className="space-y-xl">
          {popularArticles.map((article, index) => (
            <article key={index} className="flex flex-col sm:flex-row gap-lg bg-white p-lg transition-shadow duration-base hover:shadow-md">
              <div className="sm:w-1/3 aspect-[4/3] overflow-hidden flex-shrink-0">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-slow hover:scale-105" />
              </div>
              <div className="sm:w-2/3 flex flex-col justify-center">
                <h3 className="font-heading text-xl font-normal text-primary mb-sm leading-tight">{article.title}</h3>
                <p className="font-primary text-sm text-text-primary leading-relaxed">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center items-center gap-sm mt-3xl">
          <button className="w-10 h-10 flex items-center justify-center bg-white text-text-secondary rounded-sm transition-all duration-fast hover:bg-primary hover:text-white cursor-pointer border border-border font-primary text-sm">1</button>
          <button className="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-sm cursor-pointer border border-primary font-primary text-sm">2</button>
          <button className="w-10 h-10 flex items-center justify-center bg-white text-text-secondary rounded-sm transition-all duration-fast hover:bg-primary hover:text-white cursor-pointer border border-border font-primary text-sm">3</button>
          <button className="w-10 h-10 flex items-center justify-center bg-white text-text-secondary rounded-sm transition-all duration-fast hover:bg-primary hover:text-white cursor-pointer border border-border font-primary text-sm">4</button>
          <button className="w-10 h-10 flex items-center justify-center bg-white text-text-secondary rounded-sm transition-all duration-fast hover:bg-primary hover:text-white cursor-pointer border border-border font-primary text-sm">5</button>
        </div>
      </div>
    </section>
  );
};

export default PopularArticles;
