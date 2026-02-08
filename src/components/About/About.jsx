import React from 'react';

const About = () => {
  return (
    <section className="py-5xl bg-background">
      <div className="max-w-container mx-auto px-8 grid grid-cols-1 min-[400px]:grid-cols-2  items-start">
        <div className="order-2 min-[400px]:order-1 max-w-[300px] min-[400px]:max-w-[400px] mx-auto text-center min-[400px]:text-left">
          <h2 className="font-heading text-3xl min-[400px]:text-4xl font-normal text-primary mb-xl text-center min-[400px]:text-left">
            What is this blog about?
          </h2>
          <div className="space-y-lg">
            <p className="font-primary text-base leading-relaxed text-text-primary text-center min-[400px]:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam aliquam dui ac nunc
              egestas interdum. Suspendisse dapibus luctus dolor quis dignissim. Proin ac auctor nibh.
              Mauris sed urna id elit dictum suscipit. Maecenas hendrerit mollis ligula vel lacinia.
              Donec tellus nisi, dignissim ut massa at, aliquet posuere augue. Phasellus dapibus
              libero purus, quis gravida nulla pulvinar at.
            </p>
            <p className="font-primary text-base leading-relaxed text-text-primary text-center min-[400px]:text-left">
              Morbi porttitor eros magna, convallis vehicula sapien gravida nec. Praesent facilisis elit varius
              metus fermentum euismod. Phasellus vulputate nunc mi, eget rutrum enim posuere
              vitae.
            </p>
          </div>
        </div>
        <div className="order-1 min-[400px]:order-2 w-full max-w-[250px] min-[400px]:max-w-[400px] mx-auto">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop"
            alt="About"
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
