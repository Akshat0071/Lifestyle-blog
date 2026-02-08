import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsCategoriesOpen(false);
  };

  const categories = [
    { name: 'Travels', path: '/category/travels' },
    { name: 'Interiors', path: '/category/interiors' },
    { name: 'Personal development', path: '/category/personal-development' },
    { name: 'Healthy food', path: '/category/healthy-food' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 bg-background shadow-sm z-fixed transition-shadow duration-base ${isScrolled ? 'shadow-md' : ''}`}>
      <div className="max-w-container mx-auto px-8 py-lg flex items-center justify-between">
        <Link to="/" className="flex flex-col gap-[2px] no-underline" onClick={closeMenu}>
          <span className="font-heading text-2xl font-normal text-text-primary leading-none">lifeh</span>
          <span className="font-primary text-xs text-text-secondary tracking-[0.5px]">lifestyle blog</span>
        </Link>

        <nav className={`md:block ${isMenuOpen ? 'fixed top-[70px] left-0 right-0 bg-background shadow-lg max-h-[calc(100vh-70px)] overflow-y-auto' : 'max-md:max-h-0 max-md:overflow-hidden'} max-md:fixed max-md:top-[70px] max-md:left-0 max-md:right-0 max-md:bg-background max-md:shadow-lg transition-[max-height] duration-base`}>
          <ul className="flex items-center gap-2xl m-0 p-0 list-none max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:p-lg">
            <li className="relative max-md:border-b max-md:border-border">
              <Link to="/" className="font-primary text-base font-normal text-text-secondary no-underline transition-colors duration-fast hover:text-primary max-md:block max-md:py-md" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li
              className="relative max-md:border-b max-md:border-border"
              onMouseEnter={() => setIsCategoriesOpen(true)}
              onMouseLeave={() => setIsCategoriesOpen(false)}
            >
              <span className="font-primary text-base font-normal text-text-secondary cursor-pointer transition-colors duration-fast hover:text-primary max-md:block max-md:py-md">
                Categories
              </span>
              <ul className={`absolute top-full left-1/2 -translate-x-1/2 mt-md bg-background shadow-lg rounded-md py-sm min-w-[200px] list-none transition-opacity duration-fast ${isCategoriesOpen ? 'opacity-100 visible' : 'opacity-0 invisible'} max-md:static max-md:transform-none max-md:mt-0 max-md:shadow-none max-md:rounded-none max-md:pl-lg max-md:bg-surface max-md:opacity-100 max-md:visible`}>
                {categories.map((category, index) => (
                  <li key={index} className="m-0">
                    <Link
                      to={category.path}
                      className="block py-sm px-lg font-primary text-sm text-text-secondary no-underline transition-all duration-fast hover:bg-surface hover:text-primary max-md:py-sm max-md:px-md"
                      onClick={closeMenu}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className="relative max-md:border-b max-md:border-border">
              <Link to="/gallery" className="font-primary text-base font-normal text-text-secondary no-underline transition-colors duration-fast hover:text-primary max-md:block max-md:py-md" onClick={closeMenu}>
                Gallery
              </Link>
            </li>

            <li className="relative max-md:border-b max-md:border-border">
              <Link to="/about" className="font-primary text-base font-normal text-text-secondary no-underline transition-colors duration-fast hover:text-primary max-md:block max-md:py-md" onClick={closeMenu}>
                About me
              </Link>
            </li>

            <li className="relative max-md:border-b-0">
              <Link to="/cooperation" className="font-primary text-base font-normal text-text-secondary no-underline transition-colors duration-fast hover:text-primary max-md:block max-md:py-md" onClick={closeMenu}>
                Cooperation
              </Link>
            </li>
          </ul>
        </nav>

        <button
          className={`flex flex-col justify-between w-6 h-[18px] bg-none border-none cursor-pointer p-0 md:hidden`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`w-full h-[2px] bg-text-primary transition-transform duration-base ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`}></span>
          <span className={`w-full h-[2px] bg-text-primary transition-opacity duration-base ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-full h-[2px] bg-text-primary transition-transform duration-base ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`}></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
