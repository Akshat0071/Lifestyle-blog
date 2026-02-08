import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { menuItems } from '../../data/content';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleDropdownToggle = (itemId) => {
    setActiveDropdown(activeDropdown === itemId ? null : itemId);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const categoriesItem = menuItems.find(item => item.id === 'categories');

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          Blog Lifestyle
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          <ul className="nav-list">
            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link ${isActive('/') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </li>
            <li
              className={`nav-item ${activeDropdown === 'categories' ? 'dropdown-active' : ''}`}
              onMouseEnter={() => setActiveDropdown('categories')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`nav-link ${activeDropdown === 'categories' ? 'active' : ''}`}
                onClick={() => handleDropdownToggle('categories')}
                aria-expanded={activeDropdown === 'categories'}
                aria-haspopup="true"
              >
                Categories
                <span className="dropdown-arrow">▼</span>
              </button>
              {activeDropdown === 'categories' && categoriesItem && (
                <ul className="dropdown-menu">
                  {categoriesItem.children.map((child) => (
                    <li key={child.id}>
                      <Link
                        to={child.path}
                        className={`dropdown-link ${isActive(child.path) ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li className="nav-item">
              <Link
                to="/gallery"
                className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Gallery
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/about"
                className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                About me
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/cooperation"
                className={`nav-link ${isActive('/cooperation') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Cooperation
              </Link>
            </li>
          </ul>
        </nav>

        {/* Search Icon */}
        <button className="search-button" aria-label="Search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav className={`nav-mobile ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          <li className="mobile-nav-item">
            <Link
              to="/"
              className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
          </li>
          <li className="mobile-nav-item">
            <button
              className={`mobile-nav-link ${activeDropdown === 'categories' ? 'active' : ''}`}
              onClick={() => handleDropdownToggle('categories')}
            >
              Categories
              <span className={`dropdown-arrow ${activeDropdown === 'categories' ? 'open' : ''}`}>▼</span>
            </button>
            {activeDropdown === 'categories' && categoriesItem && (
              <ul className="mobile-dropdown">
                {categoriesItem.children.map((child) => (
                  <li key={child.id}>
                    <Link
                      to={child.path}
                      className={`mobile-dropdown-link ${isActive(child.path) ? 'active' : ''}`}
                      onClick={closeMobileMenu}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li className="mobile-nav-item">
            <Link
              to="/gallery"
              className={`mobile-nav-link ${isActive('/gallery') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Gallery
            </Link>
          </li>
          <li className="mobile-nav-item">
            <Link
              to="/about"
              className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              About me
            </Link>
          </li>
          <li className="mobile-nav-item">
            <Link
              to="/cooperation"
              className={`mobile-nav-link ${isActive('/cooperation') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Cooperation
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
