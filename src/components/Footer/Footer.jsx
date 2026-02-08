import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface py-3xl">
      <div className="max-w-container mx-auto px-8">
        <nav className="flex flex-wrap justify-center items-center gap-lg mb-xl">
          <Link to="/" className="font-primary text-sm text-text-secondary no-underline transition-colors duration-fast hover:text-primary">Home</Link>
          <Link to="/about" className="font-primary text-sm text-text-secondary no-underline transition-colors duration-fast hover:text-primary">About me</Link>
          <Link to="/gallery" className="font-primary text-sm text-text-secondary no-underline transition-colors duration-fast hover:text-primary">Gallery</Link>
          <Link to="/cooperation" className="font-primary text-sm text-text-secondary no-underline transition-colors duration-fast hover:text-primary">Cooperation</Link>
        </nav>

        <div className="flex justify-center items-center gap-lg mb-xl">
          <a href="https://facebook.com" className="text-text-secondary transition-colors duration-fast hover:text-primary" aria-label="Facebook">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </a>
          <a href="https://instagram.com" className="text-text-secondary transition-colors duration-fast hover:text-primary" aria-label="Instagram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href="https://twitter.com" className="text-text-secondary transition-colors duration-fast hover:text-primary" aria-label="Twitter">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
            </svg>
          </a>
        </div>

        <div className="text-center">
          <p className="font-primary text-xs text-text-tertiary m-0">&copy; {currentYear} Lifestyle Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
