import { philosophyContent } from '../../data/content';
import './Philosophy.css';

const Philosophy = () => {
  return (
    <section className="philosophy section">
      <div className="container">
        <h2 className="philosophy-title">{philosophyContent.title}</h2>
        <div className="philosophy-content">
          <div className="philosophy-text">
            <p className="philosophy-description">
              {philosophyContent.description}
            </p>
          </div>
          <div className="philosophy-images">
            {philosophyContent.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Philosophy ${index + 1}`}
                className={`philosophy-image philosophy-image-${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
