import React from 'react';

const Philosophy = () => {
  const images = [
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&h=600&fit=crop',

  ];

  return (
    <section className="py-5xl bg-background">
      <div className="max-w-container mx-auto px-8 grid grid-cols-1 md:grid-cols-2 items-start">
        <div className="order-2 md:order-1 max-w-[300px] md:max-w-[400px] mx-auto text-center md:text-left">
          <h2 className="font-heading text-3xl md:text-4xl font-normal text-primary mb-xl text-center md:text-left">My philosophy</h2>
          <div className="space-y-lg">
            <p className="font-primary text-base leading-relaxed text-text-primary text-center md:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer rutrum libero nec odio vulputate,
              sed finibus nisl lobortis. Morbi justo arcu, viverra venenatis maximus ut, sagittis in diam.
              Phasellus sollicitudin euismod auctor. Etiam ornare, felis et molestie maximus, ex dolor cursus
              eros, non gravida lorem turpis congue eros. Nam molestie odio leo, et lacinia augue varius at.
            </p>
            <p className="font-primary text-base leading-relaxed text-text-primary text-center md:text-left">
              Aliquam elementum lorem eu massa semper, ac volutpat lectus sagittis. Pellentesque faucibus
              massa ac elit mollis, et pretium ligula elementum. Nullam vel fringilla nisi, in tincidunt dui.
              Curabitur ac arcu ligula. Vestibulum sed dui euismod, dapibus ex ac, porta leo. Nulla a ipsum
              mattis, facilisis urna nec, rhoncus elit.
            </p>
          </div>
        </div>
        <div className="order-1 md:order-2 w-full max-w-[250px] md:max-w-[400px] mx-auto">
          {images.map((image, index) => (
            <div key={index} className="aspect-square overflow-hidden">
              <img src={image} alt={`Philosophy ${index + 1}`} className="w-full h-full object-cover transition-transform duration-slow hover:scale-110" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
