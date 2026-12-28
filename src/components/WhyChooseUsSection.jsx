import { Award, UserCheck, Sparkles, Flower2, HeartHandshake } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/homeData.js';
import './WhyChooseUsSection.css';

const ICON_MAP = {
  Award,
  UserCheck,
  Sparkles,
  Flower2,
  HeartHandshake,
};

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="why" aria-labelledby="why-heading">
      <div className="container why__grid">
        <div className="why__intro reveal">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            <span>Our Promise</span>
          </div>
          <h2 id="why-heading" className="headline-lg">
            Why Choose Kumari&apos;s Beauty Clinic?
          </h2>
          <p className="body-md">
            Every detail of our clinic is thoughtfully crafted around hygiene, warmth, quality, and
            individual attention — so you always feel heard, relaxed, and radiant.
          </p>
          <div className="why__divider" aria-hidden="true" />
          <p className="why__note">
            Dedicated women&apos;s care across everyday grooming, skin rejuvenation, and milestone
            celebrations.
          </p>
        </div>

        <div className="why__cards">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            return (
              <article
                key={item.id}
                className={`why-card ${idx === WHY_CHOOSE_US.length - 1 ? 'why-card--wide' : ''} reveal reveal-delay-${(idx % 3) + 1}`}
              >
                <div className="why-card__icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="headline-sm why-card__title">{item.title}</h3>
                  <p className="body-sm">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
