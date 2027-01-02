import { Link, useNavigate } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import logoImg from '../assets/logo.webp';
import { NAV_LINKS, SERVICES, CONTACT_INFO, SOCIAL_LINKS } from '../data/homeData.js';
import './Footer.css';

const SOCIAL_ICON_MAP = {
  Instagram,
  Facebook,
  WhatsApp: MessageCircle,
};

const PAGE_ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  bridal: '/bridal',
  gallery: '/gallery',
  testimonials: '/testimonials',
  contact: '/contact',
};

export default function Footer({ onBookService }) {
  const navigate = useNavigate();

  const handleServiceClick = (bookingLabel) => {
    if (onBookService) {
      onBookService(bookingLabel);
    } else {
      navigate('/services');
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" aria-label="Kumari's Beauty Clinic — Home">
            <img
              src={logoImg}
              alt="Kumari's Beauty Clinic Logo"
              className="footer__logo"
              width="384"
              height="256"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className="body-sm footer__tagline">
            A women&apos;s beauty salon and beauty clinic dedicated to refined care, elegance, and
            lasting confidence.
          </p>
          <div className="footer__socials" aria-label="Social media links (placeholders)">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.label] || MessageCircle;
              return (
                <Link
                  key={social.label}
                  to="/contact"
                  aria-label={`${social.label} (placeholder link)`}
                  className="footer__social-btn"
                >
                  <Icon size={17} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__list">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <Link to={PAGE_ROUTES[item.id] || '/'} className="footer__link">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/login" className="footer__link">
                Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Our Services</h3>
          <ul className="footer__list">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => handleServiceClick(service.bookingLabel)}
                  className="footer__link footer__link-btn"
                >
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Contact &amp; Hours</h3>
          <address className="footer__address">
            <p>{CONTACT_INFO.address}</p>
            <p>{CONTACT_INFO.city}</p>
            <p>{CONTACT_INFO.phone}</p>
            <p>
              <a href={`mailto:${CONTACT_INFO.email}`} className="footer__link">
                {CONTACT_INFO.email}
              </a>
            </p>
            <p className="footer__hours">{CONTACT_INFO.hours}</p>
          </address>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>&copy; 2026 Kumari&apos;s Beauty Clinic. All rights reserved.</span>
          <span>Luxury Editorial Beauty &amp; Women&apos;s Care</span>
        </div>
      </div>
    </footer>
  );
}
