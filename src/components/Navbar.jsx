import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, CalendarDays } from 'lucide-react';
import logoImg from '../assets/logo.webp';
import { NAV_LINKS } from '../data/homeData.js';
import './Navbar.css';

const PAGE_ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  bridal: '/bridal',
  gallery: '/gallery',
  testimonials: '/testimonials',
  contact: '/contact',
};

export default function Navbar({ onBookClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    if (mobileRef.current) {
      mobileRef.current.inert = !menuOpen;
    }
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleBrandClick = (e) => {
    setMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookAction = () => {
    setMenuOpen(false);
    if (onBookClick) {
      onBookClick();
    } else {
      navigate('/contact');
    }
  };

  const renderNavItem = (item, isMobile = false) => {
    const targetPath = PAGE_ROUTES[item.id] || '/';
    const isItemActive = location.pathname === targetPath;

    const className = isMobile
      ? `navbar__mobile-link ${isItemActive ? 'navbar__mobile-link--active' : ''}`
      : `navbar__link ${isItemActive ? 'navbar__link--active' : ''}`;

    return (
      <Link
        key={item.id}
        to={targetPath}
        onClick={(e) => {
          setMenuOpen(false);
          if (item.id === 'home' && isHome) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className={className}
        aria-current={isItemActive ? 'page' : undefined}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link
          to="/"
          onClick={handleBrandClick}
          className="navbar__brand"
          aria-label="Kumari's Beauty Clinic — Home"
        >
          <img
            src={logoImg}
            alt="Kumari's Beauty Clinic logo"
            className="navbar__logo"
            width="108"
            height="72"
          />
        </Link>

        <nav aria-label="Primary Navigation" className="navbar__nav">
          {NAV_LINKS.map((item) => renderNavItem(item, false))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            onClick={handleBookAction}
            className="btn btn-primary navbar__cta"
          >
            <CalendarDays size={15} aria-hidden="true" />
            <span>Book Appointment</span>
          </button>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <div
        ref={mobileRef}
        id="mobile-navigation"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile Navigation" className="container navbar__mobile-nav">
          {NAV_LINKS.map((item) => renderNavItem(item, true))}

          <div className="navbar__mobile-actions">
            <button
              type="button"
              onClick={handleBookAction}
              className="btn btn-primary navbar__mobile-btn"
            >
              <CalendarDays size={15} aria-hidden="true" />
              <span>Book Appointment</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
