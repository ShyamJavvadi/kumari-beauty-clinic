import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Lock, CalendarDays } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { NAV_LINKS } from '../data/homeData.js';
import './Navbar.css';

export default function Navbar({ activeSection, onBookClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookAction = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="navbar__brand"
          aria-label="Kumari's Beauty Clinic — Home"
        >
          <img
            src={logoImg}
            alt="Kumari's Beauty Clinic logo"
            className="navbar__logo"
            width="56"
            height="56"
          />
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">Kumari&apos;s</span>
            <span className="navbar__brand-sub">Beauty Clinic</span>
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="navbar__nav">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <Link to="/login" className="navbar__login-link">
            <Lock size={14} aria-hidden="true" />
            <span>Admin Login</span>
          </Link>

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
        id="mobile-navigation"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile Navigation" className="container navbar__mobile-nav">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}

          <div className="navbar__mobile-actions">
            <Link
              to="/login"
              className="btn btn-secondary navbar__mobile-btn"
              onClick={() => setMenuOpen(false)}
            >
              <Lock size={15} aria-hidden="true" />
              <span>Admin Login</span>
            </Link>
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
