import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=2400&h=800&fit=crop"
          alt="Lifestyle blog hero"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="container">
          <span className="hero-category">LIFESTYLE</span>
          <h1 className="hero-title">
            My lifestyle blog
          </h1>
          <button className="hero-button">Read more</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
