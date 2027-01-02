import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import { WELCOME_MEDIA } from '../data/homeData.js';
import FloralAccent from './FloralAccent.jsx';
import './WelcomeSection.css';

export default function WelcomeSection() {
  const scrollToWhy = (e) => {
    e.preventDefault();
    const target = document.getElementById('why-choose-us');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="welcome floral-host" aria-labelledby="welcome-heading">
      <FloralAccent variant="top-right" />
      <div className="container welcome__grid">
        <div className="welcome__visuals reveal">
          <div className="gold-frame welcome__main-frame">
            <img
              src={WELCOME_MEDIA.interior}
              alt={WELCOME_MEDIA.interiorAlt}
              width={WELCOME_MEDIA.interiorWidth}
              height={WELCOME_MEDIA.interiorHeight}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="welcome__inset-frame">
            <img
              src={WELCOME_MEDIA.detail}
              alt={WELCOME_MEDIA.detailAlt}
              width={WELCOME_MEDIA.detailWidth}
              height={WELCOME_MEDIA.detailHeight}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="welcome__copy reveal reveal-delay-1">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>Welcome to Our Sanctuary</span>
          </div>

          <h2 id="welcome-heading" className="display-md">
            Refined Care, Crafted Around You
          </h2>

          <p className="body-lg">
            At Kumari&apos;s Beauty Clinic, every visit begins with unhurried listening. We blend
            serene salon rituals with thoughtful skin and hair care inside a calm, women-centred
            space built for comfort, privacy, and lasting confidence.
          </p>

          <div className="welcome__philosophy">
            <article className="philosophy-item">
              <div className="philosophy-item__icon" aria-hidden="true">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="philosophy-item__title">Our Beauty Philosophy</h3>
                <p className="body-sm">
                  Beauty care should enhance your natural radiance rather than mask it. Every
                  facial, hair ritual, and makeup finish is tailored to leave you feeling poised and
                  comfortable in your own skin.
                </p>
              </div>
            </article>

            <article className="philosophy-item">
              <div className="philosophy-item__icon" aria-hidden="true">
                <Heart size={18} />
              </div>
              <div>
                <h3 className="philosophy-item__title">Unhurried Personal Attention</h3>
                <p className="body-sm">
                  Before recommending any treatment, we listen to your goals, sensitivities, and
                  preferred pace so every session feels restorative and genuinely personal.
                </p>
              </div>
            </article>
          </div>

          <div className="welcome__actions">
            <Link to="/about" className="text-link">
              <span>Read Our Story</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href="#why-choose-us" onClick={scrollToWhy} className="text-link">
              <span>Discover Our Promise</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
