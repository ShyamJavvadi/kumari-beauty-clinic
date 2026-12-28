import { CalendarDays, ArrowDownRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/homeData.js';
import './HeroSection.css';

export default function HeroSection({ onBookClick }) {
  const scrollToServices = (e) => {
    e.preventDefault();
    const target = document.getElementById('services');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      {/* Subtle architectural editorial background wash using clinic photography */}
      <div className="hero__bg" aria-hidden="true">
        <img
          src={HERO_MEDIA.backdrop}
          alt=""
          className="hero__bg-img"
          decoding="async"
        />
        <div className="hero__bg-overlay" />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>Women&apos;s Beauty Salon &amp; Clinic</span>
          </div>

          <h1 id="hero-heading" className="display-xl hero__title">
            Where Beauty Meets Elegance
          </h1>

          <p className="body-lg hero__lead">
            Welcome to Kumari&apos;s Beauty Clinic — a serene women-centred sanctuary offering
            personalised facial treatments, skin care, hair rituals, and timeless bridal artistry
            crafted to celebrate your natural radiance.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              onClick={() => onBookClick()}
              className="btn btn-primary btn-lg"
            >
              <CalendarDays size={16} aria-hidden="true" />
              <span>Book Your Appointment</span>
            </button>
            <a
              href="#services"
              onClick={scrollToServices}
              className="btn btn-secondary btn-lg"
            >
              <span>Explore Our Services</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>

          <dl className="hero__pillars" aria-label="Clinic highlights">
            <div>
              <dt>Artistry</dt>
              <dd>Bridal &amp; Soft-Glam</dd>
            </div>
            <div>
              <dt>Clinical Care</dt>
              <dd>Personalised Facials</dd>
            </div>
            <div>
              <dt>Atmosphere</dt>
              <dd>Private &amp; Serene</dd>
            </div>
          </dl>
        </div>

        <div className="hero__media">
          <div className="hero__frame gold-frame">
            <img
              src={HERO_MEDIA.portrait}
              alt={HERO_MEDIA.portraitAlt}
              className="hero__portrait"
              {...{ fetchpriority: 'high' }}
            />
          </div>
          <div className="hero__caption-card">
            <span className="hero__caption-eyebrow">Quiet Luxury</span>
            <p className="hero__caption-text">
              Unhurried care designed around comfort, hygiene, and lasting confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
