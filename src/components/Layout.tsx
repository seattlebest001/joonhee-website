import React, { useEffect, useState, useRef } from 'react';
import { Menu, Phone, X, ArrowUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { RemoveScroll } from 'react-remove-scroll';
import FocusTrap from 'focus-trap-react';
import logo from '../assets/Logo.png';
import { images } from '../utils/images';

const NAVIGATION = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about-us' },
  { name: 'Our Home', path: '/our-home' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

const getMetaData = (pathname: string) => {
  const baseTitle = "Joonhee Ahana Senior Living";
  const basePath = "https://JoonheeAhana.com";

  const routes = {
    '/': {
      title: `${baseTitle} - Quality Senior Care in Everett, WA`,
      description: "Experience compassionate 24/7 senior care in our family-owned care home. Providing personalized care services in a warm, welcoming environment in Everett, WA.",
      path: basePath
    },
    '/about-us': {
      title: `About Us - ${baseTitle}`,
      description: "Learn about our dedicated team and our commitment to providing exceptional senior care services in Everett, WA.",
      path: `${basePath}/about-us`
    },
    '/our-home': {
      title: `Our Home - ${baseTitle}`,
      description: "Comprehensive senior care services including 24/7 care, medication management, and personalized assistance in a comfortable home environment.",
      path: `${basePath}/our-home`
    },
    '/faq': {
      title: `Frequently Asked Questions - ${baseTitle}`,
      description: "Find answers to common questions about our senior care services, facilities, and care approach in Everett, WA.",
      path: `${basePath}/faq`
    },
    '/contact': {
      title: `Contact Us - ${baseTitle}`,
      description: "Get in touch with Joonhee Ahana Senior Living. Schedule a tour or learn more about our senior care services in Everett, WA.",
      path: `${basePath}/contact`
    }
  };

  return routes[pathname as keyof typeof routes] || routes['/'];
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const metaData = getMetaData(location.pathname);

  // Handle keyboard navigation for mobile menu
  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isMenuOpen) {
      closeMenu();
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    // Return focus to the menu button when closing
    menuButtonRef.current?.focus();
  };

  const openMenu = () => {
    lastFocusedElementRef.current = document.activeElement as HTMLElement;
    setIsMenuOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
      setIsScrolled(window.scrollY > 50);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 relative">
      {/* Skip to main content link - hidden by default, visible on focus */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:p-4 focus:bg-white focus:text-[#083b29] focus:shadow-lg focus:rounded-md focus:outline-none focus:ring-2 focus:ring-[#083b29]"
      >
        Skip to main content
      </a>
      
      <Helmet>
        {/* ... (Helmet content remains unchanged) ... */}
      </Helmet>

      <header className="fixed w-full bg-white/80 backdrop-blur-md shadow-lg z-50" role="banner">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Left Navigation */}
            <nav
              className="hidden md:flex items-center space-x-8"
              role="navigation"
              aria-label="Primary navigation"
            >
              {NAVIGATION.slice(0, 3).map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={scrollToTop}
                  className={`
                    relative px-2 py-1 text-sm font-medium tracking-wide
                    transition-all duration-300 ease-out
                    before:absolute before:inset-x-0 before:bottom-0 before:h-[2px]
                    before:origin-left before:scale-x-0 before:bg-[#083b29]
                    before:transition-transform before:duration-300
                    hover:text-[#083b29] focus:outline-none focus:ring-2 focus:ring-[#083b29] focus:ring-offset-2 rounded-md
                    ${location.pathname === item.path
                      ? 'text-[#083b29] before:scale-x-100'
                      : 'text-gray-800 hover:before:scale-x-100'
                    }
                  `}
                  aria-current={location.pathname === item.path ? 'page' : undefined}
                >
                  {item.name.toUpperCase()}
                </Link>
              ))}
            </nav>

            {/* Center Logo */}
            <Link
              to="/"
              className="flex flex-col items-center hover:opacity-90 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-[#083b29] focus:ring-offset-2 rounded-md"
              aria-label="Joonhee Ahana Senior Living - Go to homepage"
              onClick={scrollToTop}
            >
              <span className="text-xl font-semibold bg-gradient-to-r from-[#083b29] to-[#0f5940] bg-clip-text text-transparent mt-1">
                Joonhee Ahana
              </span>
              <span className="text-sm text-gray-800">SENIOR LIVING</span>
            </Link>

            {/* Right Navigation */}
            <nav
              className="hidden md:flex items-center space-x-8"
              role="navigation"
              aria-label="Secondary navigation"
            >
              <Link
                to="/faq"
                onClick={scrollToTop}
                className={`
                  relative px-2 py-1 text-sm font-medium tracking-wide
                  transition-all duration-300 ease-out
                  before:absolute before:inset-x-0 before:bottom-0 before:h-[2px]
                  before:origin-left before:scale-x-0 before:bg-[#083b29]
                  before:transition-transform before:duration-300
                  hover:text-[#083b29] focus:outline-none focus:ring-2 focus:ring-[#083b29] focus:ring-offset-2 rounded-md
                  ${location.pathname === '/faq'
                    ? 'text-[#083b29] before:scale-x-100'
                    : 'text-gray-800 hover:before:scale-x-100'
                  }
                `}
                aria-current={location.pathname === '/faq' ? 'page' : undefined}
              >
                FAQS
              </Link>
              <Link
                to="/contact"
                onClick={scrollToTop}
                className="
                  bg-gradient-to-r from-[#083b29] to-[#0f5940]
                  text-white text-sm font-medium tracking-wide
                  px-6 py-2.5 rounded-full
                  transform transition-all duration-300
                  hover:shadow-lg hover:scale-105
                  focus:outline-none focus:ring-2 focus:ring-[#083b29] focus:ring-offset-2
                "
                aria-label="Contact us"
              >
                CONTACT
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button
              ref={menuButtonRef}
              onClick={() => isMenuOpen ? closeMenu() : openMenu()}
              className="
                md:hidden rounded-full p-2.5
                text-gray-800 hover:text-[#083b29]
                hover:bg-gray-100/80
                transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-[#083b29]
              "
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div
          id="mobile-menu"
          ref={menuRef}
          className={`
            md:hidden fixed inset-x-0 top-20
            bg-white/95 backdrop-blur-md shadow-lg
            transform transition-all duration-300 ease-out
            ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}
          `}
          aria-hidden={!isMenuOpen}
          role="dialog"
          aria-modal={isMenuOpen}
          aria-label="Mobile navigation menu"
        >
          <FocusTrap active={isMenuOpen}>
            <RemoveScroll enabled={isMenuOpen}>
              <nav
                className="max-w-7xl mx-auto px-4 py-6"
                role="navigation"
                aria-label="Mobile navigation"
              >
                <div className="grid gap-4">
                  {NAVIGATION.map((item, index) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`
                        group relative overflow-hidden
                        px-4 py-3 rounded-xl
                        text-base font-medium tracking-wide
                        transition-all duration-300
                        focus:outline-none focus:ring-2 focus:ring-[#083b29]
                        ${location.pathname === item.path
                          ? 'bg-gradient-to-r from-[#083b29] to-[#0f5940] text-white'
                          : 'text-gray-800 hover:bg-gray-50'
                        }
                      `}
                      onClick={() => {
                        closeMenu();
                        scrollToTop();
                      }}
                      style={{
                        transitionDelay: `${index * 50}ms`
                      }}
                      aria-current={location.pathname === item.path ? 'page' : undefined}
                    >
                      <span className="relative z-10 flex items-center justify-between">
                        {item.name.toUpperCase()}
                        {location.pathname === item.path && (
                          <span className="ml-2" aria-hidden="true">•</span>
                        )}
                      </span>
                    </Link>
                  ))}
                </div>
              </nav>
            </RemoveScroll>
          </FocusTrap>
        </div>
      </header>

      <main id="main-content" className="pt-20" tabIndex={-1}>
        {children}
      </main>

      <footer className="bg-[#083b29] text-white mt-16" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col items-center text-center mb-8">
            <Link 
              to="/" 
              onClick={scrollToTop} 
              className="mb-4 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#083b29] rounded-md"
              aria-label="Joonhee Ahana Senior Living - Return to homepage"
            >
              <img src={logo} alt="Joonhee Ahana Logo" className="w-24 mx-auto mb-3 filter" />
              <span className="text-2xl font-semibold">Joonhee Ahana</span>
              <span className="block text-sm text-gray-300 mt-1">SENIOR LIVING</span>
            </Link>
          </div>

          <nav className="mb-8" aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={scrollToTop}
                    className="text-gray-300 hover:text-white transition-colors font-bold focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#083b29] rounded-md px-2 py-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <hr className="border-gray-600 max-w-2xl mx-auto mb-8 mt-12" role="presentation" />
          <div className="text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Joonhee Ahana Senior Living. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`
          fixed right-6 bottom-6 
          bg-gradient-to-r from-[#083b29] to-[#0f5940] 
          text-white p-4 rounded-full 
          shadow-xl hover:shadow-2xl hover:scale-110 
          transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-[#083b29] focus:ring-offset-2
          ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
        `}
        aria-label="Back to top of page"
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
};

export default Layout;
