import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BookingModal from '../components/BookingModal.jsx';
import PageMeta from '../components/PageMeta.jsx';
import serviceBeauty from '../assets/service-beauty.webp';
import './testimonials.css';

const reviews = [
  {
    name: 'Sample Customer 01',
    service: 'Facial Treatment',
    rating: 5,
    message:
      'This is sample testimonial content. Replace it with genuine feedback from a customer who experienced this service.',
  },
  {
    name: 'Sample Customer 02',
    service: 'Bridal Makeup',
    rating: 5,
    message:
      "This is sample testimonial content. Add the customer's actual experience and feedback here after receiving permission.",
  },
  {
    name: 'Sample Customer 03',
    service: 'Hair Care',
    rating: 5,
    message:
      "This is sample testimonial content. Replace it with an authentic review describing the customer's experience.",
  },
  {
    name: 'Sample Customer 04',
    service: 'Skin Care',
    rating: 5,
    message:
      'This is sample testimonial content. Use genuine customer feedback rather than publishing invented reviews.',
  },
  {
    name: 'Sample Customer 05',
    service: 'Party Makeup',
    rating: 5,
    message:
      "This is sample testimonial content. Replace this paragraph with a real customer's feedback.",
  },
  {
    name: 'Sample Customer 06',
    service: 'Beauty Treatment',
    rating: 5,
    message: 'This is sample testimonial content. Add an authentic customer review with their consent.',
  },
];

function Testimonials() {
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
    <div className="testimonials-page">
      <PageMeta
        title="Testimonials — Kumari's Beauty Clinic"
        description="Client reflections and sample placeholder testimonials for Kumari's Beauty Clinic beauty, skin, hair, and bridal services."
        path="/testimonials"
      />
      <Navbar onBookClick={() => openBooking('')} />

      <main id="main-content">
        <section
          className="testimonials-hero"
          style={{ '--testimonials-hero-bg': `url(${serviceBeauty})` }}
        >
          <div className="testimonials-overlay" />
          <div className="testimonials-hero-content">
            <span>YOUR TRUST, OUR BEAUTY</span>
            <h1>
              Words of <i>Appreciation</i>
            </h1>
            <p>
              Every beauty journey is special. Discover the experiences shared by our customers.
            </p>
          </div>
        </section>

        <section className="testimonials-intro">
          <span className="testimonials-label">CUSTOMER EXPERIENCES</span>
          <h2>
            Beautiful Experiences, <span>Meaningful Moments</span>
          </h2>
          <p>
            We value every customer and every experience. Your feedback helps us continue improving
            our services and creating welcoming beauty experiences.
          </p>
        </section>

        <section className="testimonials-reviews">
          <div className="testimonials-heading">
            <span className="testimonials-label">WHAT CUSTOMERS SAY</span>
            <h2>
              Customer <span>Testimonials</span>
            </h2>
          </div>

          <div className="testimonials-grid">
            {reviews.map((review) => (
              <article className="testimonials-page-card" key={review.name}>
                <div className="testimonial-quote">&ldquo;</div>

                <div
                  className="testimonial-stars"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {'★'.repeat(review.rating)}
                </div>

                <p>{review.message}</p>

                <div className="testimonial-divider" />

                <h3>{review.name}</h3>
                <span>{review.service}</span>
                <small>Sample review – replace before publishing</small>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials-feedback">
          <div>
            <span className="testimonials-label">YOUR VOICE MATTERS</span>
            <h2>
              Share Your <span>Experience</span>
            </h2>
            <p>
              Have you visited Kumari&apos;s Beauty Clinic? We&apos;d love to hear about your
              experience.
            </p>
            <Link to="/contact" className="testimonials-btn">
              Share Your Feedback ↗
            </Link>
          </div>

          <div className="testimonials-feedback-decoration" aria-hidden="true">
            K
          </div>
        </section>

        <section className="testimonials-cta">
          <span className="testimonials-label">YOUR BEAUTY JOURNEY</span>
          <h2>
            Experience the Difference <span>For Yourself</span>
          </h2>
          <p>Connect with us and explore our beauty services.</p>
          <button
            type="button"
            onClick={() => openBooking('')}
            className="testimonials-btn"
          >
            Book An Appointment ↗
          </button>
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

export default Testimonials;
