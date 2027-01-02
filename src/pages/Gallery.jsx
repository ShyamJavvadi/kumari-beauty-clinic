import { useState, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BookingModal from '../components/BookingModal.jsx';
import PageMeta from '../components/PageMeta.jsx';
import serviceBridal from '../assets/service-bridal.webp';
import serviceParty from '../assets/service-party.webp';
import serviceFacial from '../assets/service-facial.webp';
import serviceHaircare from '../assets/service-haircare.webp';
import serviceSkincare from '../assets/service-skincare.webp';
import serviceBeauty from '../assets/service-beauty.webp';
import clinicInterior from '../assets/clinic-interior.webp';
import bridalDaytime from '../assets/hero-portrait.webp';
import './gallery.css';

const galleryImages = [
  { title: 'Bridal Elegance', category: 'Bridal', image: serviceBridal },
  { title: 'Beauty Portrait', category: 'Makeup', image: serviceParty },
  { title: 'Skin Care', category: 'Skin Care', image: serviceFacial },
  { title: 'Hair Styling', category: 'Hair Care', image: serviceHaircare },
  { title: 'Daytime Bridal Glow', category: 'Bridal', image: bridalDaytime },
  { title: 'Clinic Lounge', category: 'Salon', image: clinicInterior },
  { title: 'Facial Treatment', category: 'Skin Care', image: serviceSkincare },
  { title: 'Private Spa Suite', category: 'Salon', image: serviceBeauty },
];

const categories = ['All', 'Bridal', 'Makeup', 'Skin Care', 'Hair Care', 'Salon'];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('');
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (!selectedImage) return;
    document.body.classList.add('modal-open');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedImage]);

  const closeLightbox = () => {
    setSelectedImage(null);
    lastTriggerRef.current?.focus();
  };

  const openBooking = useCallback((serviceName = '') => {
    setBookingService(serviceName);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((item) => item.category === activeCategory);

  return (
    <div className="gallery-page">
      <PageMeta
        title="Gallery — Kumari's Beauty Clinic"
        description="Browse bridal looks, makeup artistry, skin care, hair styling, and serene clinic interiors at Kumari's Beauty Clinic."
        path="/gallery"
      />
      <Navbar onBookClick={() => openBooking('')} />

      <main id="main-content">
        <section
          className="gallery-hero"
          style={{ '--gallery-hero-bg': `url(${clinicInterior})` }}
        >
          <div className="gallery-hero-overlay" />
          <div className="gallery-hero-content">
            <span>OUR BEAUTY COLLECTION</span>
            <h1>
              Moments of <i>Beauty</i>
            </h1>
            <p>
              Explore our gallery of beauty, elegance and creativity. Every image tells a story of
              personal style.
            </p>
          </div>
        </section>

        <section className="gallery-intro">
          <span className="gallery-label">THE ART OF BEAUTY</span>
          <h2>
            A Collection of <span>Beautiful Moments</span>
          </h2>
          <p>
            Discover our beauty inspiration through bridal looks, makeup, skin care, hair styling,
            and serene clinic spaces.
          </p>
        </section>

        <section className="gallery-collection">
          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? 'active' : ''}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredImages.map((item, index) => (
              <button
                type="button"
                className="gallery-item"
                key={`${item.title}-${index}`}
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setSelectedImage(item);
                }}
                aria-label={`View ${item.title}`}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <span className="gallery-zoom">View Image ↗</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {selectedImage && (
          <div
            className="gallery-lightbox"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${selectedImage.title}`}
          >
            <button
              className="gallery-close"
              onClick={closeLightbox}
              type="button"
              aria-label="Close image preview"
              autoFocus
            >
              ×
            </button>
            <div
              className="gallery-lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.image} alt={selectedImage.title} />
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.category}</p>
            </div>
          </div>
        )}

        <section className="gallery-cta">
          <span className="gallery-label">YOUR BEAUTY STORY</span>
          <h2>
            Let&apos;s Create Something <span>Beautiful</span>
          </h2>
          <p>Get in touch with us to explore our beauty services.</p>
          <Link to="/contact" className="gallery-btn">
            Book an Appointment ↗
          </Link>
        </section>
      </main>

      <Footer onBookService={openBooking} />

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={closeBooking}
      />
    </div>
  );
}

export default Gallery;
