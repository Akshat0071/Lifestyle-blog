import React from 'react';

const Categories = () => {
  const categories = [
    {
      title: 'TRAVELS',
      description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=800&fit=crop',
      link: '/categories/travels'
    },
    {
      title: 'INTERIORS',
      description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
      image: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=600&h=800&fit=crop',
      link: '/categories/interiors'
    },
    {
      title: 'PERSONAL DEVELOPMENT',
      description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=800&fit=crop',
      link: '/categories/personal-development'
    },
    {
      title: 'HEALTHY FOOD',
      description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=800&fit=crop',
      link: '/categories/healthy-food'
    }
  ];

  return (
    <section className="py-5xl bg-surface">
      <div className="max-w-container mx-auto px-8">
        <h2 className="font-heading text-3xl md:text-4xl font-normal text-primary mb-3xl text-center">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl md:gap-2xl">
          {categories.map((category, index) => (
            <div key={index} className="overflow-hidden group">
              <a
                href={category.link}
                className="relative overflow-visible cursor-pointer block aspect-[3/4] mb-2xl"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-slow group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 flex justify-center transform translate-y-1/2">
                  <button className="bg-[#6B8E6F] text-white font-heading text-lg md:text-xl font-normal px-xl py-md transition-all duration-base hover:bg-[#5a7a5e] max-w-[85%] text-center">
                    {category.title}
                  </button>
                </div>
              </a>
              <p className="font-primary text-sm text-text-primary leading-relaxed text-center px-md mt-md">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
