import React from 'react';

const Hero = () => {
  return (
    <section className="mt-[70px] bg-surface py-4xl md:py-5xl lg:py-6xl">
      <div className="max-w-container mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-3xl md:gap-4xl lg:gap-5xl items-center">
        <div className="w-full max-w-[500px] md:max-w-none mx-auto">
          <img
            src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=1000&fit=crop"
            alt="Plant in glass vase"
            className="w-full h-auto block"
          />
        </div>
        <div className="text-center md:text-left">
          <h1 className="font-heading text-5xl md:text-6xl font-normal text-primary leading-[1.1] m-0">
            My<br />
            lifestyle<br />
            blog
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
