import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { NAV_LINKS, SERVICES, CONTACT_INFO, SOCIAL_LINKS } from '../data/homeData.js';
import './Footer.css';

const SOCIAL_ICON_MAP = {
  Instagram,
  Facebook,
  WhatsApp: MessageCircle,
};

export default function Footer({ onBookService }) {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img
            src={logoImg}
            alt="Kumari's Beauty Clinic Logo"
            className="footer__logo"
            loading="lazy"
          />
          <p className="body-sm footer__tagline">
            A women&apos;s beauty salon and beauty clinic dedicated to refined care, elegance, and
            lasting confidence.
          </p>
          <div className="footer__socials" aria-label="Social media links (placeholders)">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.label] || MessageCircle;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => scrollToSection(e, 'contact')}
                  aria-label={`${social.label} (placeholder link)`}
                  className="footer__social-btn"
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__list">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="footer__link"
                >
                  {item.label}
                </a>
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
                  onClick={() => onBookService(service.bookingLabel)}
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
