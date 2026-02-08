import { Link } from 'react-router-dom';
import { menuItems } from '../../data/content';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <Link to="/" className="footer-logo">
              Blog Lifestyle
            </Link>
            <p className="footer-description">
              A space dedicated to travels, interiors, personal development, and healthy food.
            </p>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              {menuItems.map((item) => (
                <li key={item.id}>
                  {item.children ? (
                    <>
                      <span className="footer-link-label">{item.label}</span>
                      <ul className="footer-sublinks">
                        {item.children.map((child) => (
                          <li key={child.id}>
                            <Link to={child.path} className="footer-link">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link to={item.path} className="footer-link">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Follow us</h3>
            <div className="footer-social">
              <a href="https://facebook.com" className="social-link" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0-5-5v14a5 5 0 0 0 5 5H5a5 5 0 0 0-5-5V5a5 5 0 0 0 5-5h14zm0 16h3a3 3 0 0 0-3-3v6a3 3 0 0 0 3-3H3z"/>
                </svg>
              </a>
              <a href="https://instagram.com" className="social-link" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 6.837 2.836 6.837 5.824 0 6.837-2.836-6.837-6.837H6.837C3.204 0 0 2.163 0 6.837 0 6.837 5.824 0 6.837-2.836-6.837-6.837H6.837zm-4.088 0c1.073 0 1.938 2.836 1.938 2.836 0 4.088 0 4.088-1.938 4.088-4.088-1.938-2.836-4.088-2.836-4.088H6.837v-6.837c0-1.073-1.938-2.836-1.938-2.836-4.088-4.088-4.088-4.088-1.938-2.836-4.088-2.836-4.088H6.837z"/>
                </svg>
              </a>
              <a href="https://twitter.com" className="social-link" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10 10 0 1-1 0 10 10v6a1 1 0 0 0-1-1H4a1 1 0 0 0-1-1V4a1 1 0 0 0 1-1h18a1 1 0 0 0 1-1V4a1 1 0 0 0 1-1zm-5 0a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V4a1 1 0 0 0 1-1h18a1 1 0 0 0 1-1V4a1 1 0 0 0 1-1z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Blog Lifestyle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
