import { useState } from 'react';
import './Subscribe.css';

const Subscribe = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setEmail('');
      setMessage('');
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }, 1000);
  };

  return (
    <section className="subscribe section">
      <div className="container">
        <div className="subscribe-content">
          <h2 className="subscribe-title">Subscribe</h2>
          <p className="subscribe-description">
            Stay updated with our latest articles and tips. Join our community and never miss a post.
          </p>
          {isSubmitted ? (
            <div className="subscribe-success">
              <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Thank you for subscribing!</span>
            </div>
          ) : (
            <form className="subscribe-form" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="subscribe-input"
                required
                disabled={isSubmitting}
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your message"
                className="subscribe-message"
                rows="4"
              />
              <button
                type="submit"
                className="subscribe-button"
                disabled={isSubmitting || !email}
              >
                {isSubmitting ? (
                  <span className="button-loader">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                ) : (
                  'Subscribe'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
