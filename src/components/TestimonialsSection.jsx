import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/homeData.js';
import './TestimonialsSection.css';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="testimonials__header reveal">
          <span className="eyebrow">
            Client Reflections &bull; Sample Placeholders
          </span>
          <h2 id="testimonials-heading" className="headline-lg">
            Words From Our Guests
          </h2>
          <p className="body-sm testimonials__disclaimer">
            The cards below display clearly labelled sample placeholder content to be replaced with
            verified client reviews.
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className={`testimonial-card reveal reveal-delay-${idx + 1}`}
            >
              <div className="testimonial-card__top">
                <div
                  className="testimonial-card__stars"
                  aria-label={`${item.rating} out of 5 stars (sample rating)`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      size={16}
                      fill="currentColor"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="testimonial-card__tag">Sample</span>
              </div>

              <blockquote className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</blockquote>

              <footer className="testimonial-card__author">
                <span className="testimonial-card__name">{item.name}</span>
                <span className="testimonial-card__service">{item.service}</span>
              </footer>
            </article>
          ))}
        </div>

        <div className="testimonials__footer">
          <Link to="/testimonials" className="text-link">
            <span>View All Testimonials</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
