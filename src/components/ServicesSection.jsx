import { CalendarDays, Clock, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/homeData.js';
import './ServicesSection.css';

export default function ServicesSection({ onBookService }) {
  return (
    <section id="services" className="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-header__text">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              <span>Curated Rituals</span>
            </div>
            <h2 id="services-heading" className="headline-lg">
              Our Services
            </h2>
            <p className="body-md section-header__sub">
              Thoughtfully tailored facial, skin, hair, makeup, and beauty treatments designed to
              nurture your natural elegance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookService('')}
            className="text-link"
          >
            <span>Book Any Treatment</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className={`service-card reveal reveal-delay-${(index % 3) + 1}`}
            >
              <div className="service-card__media">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="service-card__img"
                />
                <span className="service-card__duration">
                  <Clock size={12} aria-hidden="true" />
                  <span>{service.duration}</span>
                </span>
              </div>

              <div className="service-card__body">
                <span className="service-card__eyebrow">{service.category}</span>
                <h3 className="headline-sm service-card__title">{service.title}</h3>
                <p className="body-sm service-card__desc">{service.description}</p>

                <div className="service-card__footer">
                  <button
                    type="button"
                    onClick={() => onBookService(service.bookingLabel)}
                    className="service-card__btn"
                  >
                    <CalendarDays size={14} aria-hidden="true" />
                    <span>Book Service</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
