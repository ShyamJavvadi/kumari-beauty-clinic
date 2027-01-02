import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BookingModal from '../components/BookingModal.jsx';
import PageMeta from '../components/PageMeta.jsx';
import serviceBridal from '../assets/service-bridal.webp';
import serviceParty from '../assets/service-party.webp';
import bridalDaytime from '../assets/hero-portrait.webp';
import './bridal.css';

const bridalServices = [
  {
    title: 'Engagement Makeup',
    description: 'An elegant makeup look for your beautiful engagement celebration.',
    image: bridalDaytime,
  },
  {
    title: 'Wedding Makeup',
    description: 'A personalized bridal look designed for your special wedding day.',
    image: serviceBridal,
  },
  {
    title: 'Reception Makeup',
    description: 'A glamorous look to make your reception moments memorable.',
    image: serviceParty,
  },
];

function Bridal() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('');

  const openBooking = useCallback((serviceName = '') => {
    setBookingService(serviceName);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  return (
    <div className="bridal-page">
      <PageMeta
        title="Bridal Beauty — Kumari's Beauty Clinic"
        description="Timeless bridal makeup, engagement styling, reception glamour, and pre-bridal beauty consultations tailored for your special day at Kumari's Beauty Clinic."
        path="/bridal"
      />
      <Navbar onBookClick={() => openBooking('Bridal Makeup')} />

      <main id="main-content">
        <section
          className="bridal-hero"
          style={{ '--bridal-hero-bg': `url(${serviceBridal})` }}
        >
          <div className="bridal-hero-overlay" />
          <div className="bridal-hero-content">
            <span>THE BRIDAL COLLECTION</span>
            <h1>
              Your Dream Day,
              <br />
              <i>Your Dream Look</i>
            </h1>
            <p>
              Celebrate your beauty with personalized bridal styling and makeup for your most
              unforgettable moments.
            </p>
            <button
              type="button"
              onClick={() => openBooking('Bridal Makeup')}
              className="bridal-btn"
            >
              Book Bridal Appointment ↗
            </button>
          </div>
        </section>

        <section className="bridal-intro">
          <span className="bridal-label">BEAUTY • ELEGANCE • LOVE</span>
          <h2>
            Every Bride Deserves to Feel <span>Beautiful</span>
          </h2>
          <p>
            Your wedding is a celebration of love, happiness and new beginnings. At Kumari&apos;s
            Beauty Clinic, we believe your bridal look should reflect your personality, style and
            individuality. Let us be part of your special beauty journey.
          </p>
        </section>

        <section className="bridal-services">
          <div className="bridal-section-heading">
            <span className="bridal-label">OUR BRIDAL SERVICES</span>
            <h2>
              For Every <span>Special Moment</span>
            </h2>
          </div>

          <div className="bridal-grid">
            {bridalServices.map((service, index) => (
              <article className="bridal-card" key={service.title}>
                <div className="bridal-card-image">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span>0{index + 1}</span>
                </div>
                <div className="bridal-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <button
                    type="button"
                    onClick={() => openBooking('Bridal Makeup')}
                    className="bridal-card-link"
                  >
                    Enquire Now ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bridal-experience">
          <div className="bridal-experience-image">
            <img src={serviceBridal} alt="Bridal beauty preparation" loading="lazy" />
          </div>
          <div className="bridal-experience-content">
            <span className="bridal-label">YOUR BEAUTY JOURNEY</span>
            <h2>
              Elegance in Every <span>Detail</span>
            </h2>
            <p>
              From understanding your preferences to creating your desired look, our focus is on
              making your bridal beauty experience comfortable, personal and memorable.
            </p>
            <button
              type="button"
              onClick={() => openBooking('Pre-Bridal Consultation')}
              className="bridal-btn"
            >
              Plan Your Bridal Look ↗
            </button>
          </div>
        </section>

        <section className="bridal-cta">
          <span className="bridal-label">LET&apos;S MAKE IT SPECIAL</span>
          <h2>
            Your Beautiful Beginning <span>Starts Here</span>
          </h2>
          <p>Get in touch with us to discuss your bridal beauty requirements.</p>
          <Link to="/contact" className="bridal-btn">
            Contact Us ↗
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

export default Bridal;
