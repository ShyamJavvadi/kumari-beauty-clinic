import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Expand, ArrowRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/homeData.js';
import FloralAccent from './FloralAccent.jsx';
import './GallerySection.css';

export default function GallerySection({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const displayed = showAll || activeCategory !== 'All' ? filtered : filtered.slice(0, 6);

  return (
    <section id="gallery" className="gallery floral-host" aria-labelledby="gallery-heading">
      <FloralAccent variant="bottom-right" />
      <div className="container">
        <div className="section-header reveal">
          <div className="section-header__text">
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              <span>Visual Portfolio</span>
            </div>
            <h2 id="gallery-heading" className="headline-lg">
              Inside the Clinic &amp; Studio
            </h2>
            <p className="body-md section-header__sub">
              Moments of radiance across our bridal portraits, makeup artistry, skin care rituals,
              and serene treatment spaces.
            </p>
          </div>

          <Link to="/gallery" className="text-link">
            <span>View Gallery</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div
          className="gallery__filters reveal"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`filter-chip ${isActive ? 'filter-chip--active' : ''}`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="gallery__grid">
          {displayed.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(displayed, idx)}
              className="gallery-card"
              aria-label={`Inspect ${item.title}`}
            >
              <div className="gallery-card__media">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery-card__overlay" aria-hidden="true">
                  <Expand size={18} />
                  <span>Preview</span>
                </span>
              </div>
              <div className="gallery-card__caption">
                <span className="gallery-card__title">{item.title}</span>
                <span className="gallery-card__cat">{item.category}</span>
              </div>
            </button>
          ))}
        </div>

        {activeCategory === 'All' && GALLERY_ITEMS.length > 6 && (
          <div className="gallery__cta">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn btn-secondary btn-lg"
            >
              <span>{showAll ? 'Show Featured Highlights' : 'View Full Gallery'}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
