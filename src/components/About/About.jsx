import { aboutContent } from '../../data/content';
import './About.css';

const About = () => {
  return (
    <section className="about section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">{aboutContent.title}</h2>
            <p className="about-description">
              {aboutContent.description}
            </p>
          </div>
          <div className="about-image">
            <img
              src={aboutContent.image}
              alt="About the blog"
              className="about-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
