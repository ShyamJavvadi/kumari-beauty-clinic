import { Link } from 'react-router-dom';
import { CalendarDays, Check, ArrowRight } from 'lucide-react';
import { BRIDAL_FEATURE } from '../data/homeData.js';
import FloralAccent from './FloralAccent.jsx';
import './BridalSection.css';

export default function BridalSection({ onBookBridal }) {
  return (
    <section id="bridal" className="bridal floral-host" aria-labelledby="bridal-heading">
      <FloralAccent variant="top-right" />
      <div className="container">
        <div className="bridal__grid">
          <div className="bridal__media reveal">
            <div className="gold-frame bridal__frame">
              <img
                src={BRIDAL_FEATURE.mainImage}
                alt={BRIDAL_FEATURE.mainAlt}
                width={BRIDAL_FEATURE.mainWidth}
                height={BRIDAL_FEATURE.mainHeight}
                loading="lazy"
                decoding="async"
                className="bridal__img"
              />
            </div>
          </div>

          <div className="bridal__copy reveal reveal-delay-1">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              <span>Bridal Atelier</span>
            </div>

            <h2 id="bridal-heading" className="display-md">
              Timeless Bridal Artistry &amp; Pre-Bridal Rituals
            </h2>

            <p className="body-lg">
              From luminous pre-bridal skin preparation to your wedding day look, our bridal
              specialists craft poised, long-wearing elegance that honours your traditions and
              feels unmistakably you.
            </p>

            <ul className="bridal__list">
              {BRIDAL_FEATURE.highlights.map((point) => (
                <li key={point} className="bridal__list-item">
                  <span className="bridal__check" aria-hidden="true">
                    <Check size={14} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="bridal__actions">
              <button
                type="button"
                onClick={() => onBookBridal('Bridal Makeup')}
                className="btn btn-primary btn-lg"
              >
                <CalendarDays size={16} aria-hidden="true" />
                <span>Book Bridal Appointment</span>
              </button>
              <Link to="/bridal" className="btn btn-secondary btn-lg">
                <span>Explore Bridal Experience</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bridal Trio Showcase */}
        <div className="bridal__trio">
          {BRIDAL_FEATURE.looks.map((look, idx) => (
            <article
              key={look.title}
              className={`bridal-look reveal reveal-delay-${idx + 1}`}
            >
              <div className="bridal-look__media">
                <img
                  src={look.image}
                  alt={look.alt}
                  width={look.width}
                  height={look.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="bridal-look__body">
                <h3 className="headline-sm">{look.title}</h3>
                <p className="body-sm">{look.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
