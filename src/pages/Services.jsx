import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Flower2, Heart, Star } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BookingModal from '../components/BookingModal.jsx';
import PageMeta from '../components/PageMeta.jsx';
import serviceFacial from '../assets/service-facial.webp';
import serviceSkincare from '../assets/service-skincare.webp';
import serviceHaircare from '../assets/service-haircare.webp';
import serviceBridal from '../assets/service-bridal.webp';
import serviceParty from '../assets/service-party.webp';
import serviceBeauty from '../assets/service-beauty.webp';
import clinicInterior from '../assets/clinic-interior.webp';
import './services.css';

const services = [
  {
    number: '01',
    title: 'Facial Treatments',
    category: 'SKIN REJUVENATION',
    description:
      'Refresh and revive your skin with personalized facial treatments designed to cleanse, nourish and restore your natural glow.',
    image: serviceFacial,
  },
  {
    number: '02',
    title: 'Skin Care',
    category: 'SKIN WELLNESS',
    description:
      'Give your skin the attention it deserves with carefully selected treatments that support healthy, radiant-looking skin.',
    image: serviceSkincare,
  },
  {
    number: '03',
    title: 'Hair Care',
    category: 'HAIR BEAUTY',
    description:
      'Pamper your hair with nourishing care and styling services designed to enhance its natural beauty and appearance.',
    image: serviceHaircare,
  },
  {
    number: '04',
    title: 'Bridal Makeup',
    category: 'BRIDAL COLLECTION',
    description:
      'Look and feel unforgettable on your special day with personalized bridal makeup that celebrates your unique beauty.',
    image: serviceBridal,
  },
  {
    number: '05',
    title: 'Party Makeup',
    category: 'SPECIAL OCCASIONS',
    description:
      'Get ready for every celebration with elegant makeup looks tailored to your style, personality and occasion.',
    image: serviceParty,
  },
  {
    number: '06',
    title: 'Beauty Treatments',
    category: 'COMPLETE BEAUTY CARE',
    description:
      'Enjoy a relaxing beauty experience with carefully selected treatments to help you feel refreshed and confident.',
    image: serviceBeauty,
  },
];

function Services() {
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
    <div className="services-page">
      <PageMeta
        title="Our Services — Kumari's Beauty Clinic"
        description="Explore personalised facial treatments, skin care, hair care, bridal makeup, party makeup, and complete beauty treatments at Kumari's Beauty Clinic."
        path="/services"
      />
      <Navbar onBookClick={() => openBooking('')} />

      <main id="main-content">
        {/* Hero Section */}
        <section
          className="services-hero"
          style={{ '--services-hero-bg': `url(${clinicInterior})` }}
        >
          <div className="services-hero-overlay" />

          <div className="services-hero-content">
            <span className="services-eyebrow">KUMARI&apos;S BEAUTY CLINIC</span>

            <h1>
              Our Beauty <span>Services</span>
            </h1>

            <p>
              Discover the art of beauty through personalized care, elegant treatments and a
              relaxing beauty experience.
            </p>

            <button
              type="button"
              onClick={() => openBooking('')}
              className="services-primary-btn"
            >
              Book An Appointment
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="services-hero-bottom">
            <span>BEAUTY</span>
            <span>•</span>
            <span>CARE</span>
            <span>•</span>
            <span>CONFIDENCE</span>
          </div>
        </section>

        {/* Introduction */}
        <section className="services-intro">
          <div className="services-intro-decoration" aria-hidden="true">
            K
          </div>

          <span className="services-section-label">THE BEAUTY EXPERIENCE</span>

          <h2>
            Beauty That Begins With <span>Care</span>
          </h2>

          <p>
            At Kumari&apos;s Beauty Clinic, we believe that beauty is personal. Every individual
            deserves care that understands their needs and celebrates their natural elegance.
            Explore our beauty services and find the experience that is right for you.
          </p>

          <div className="services-gold-line" />
        </section>

        {/* Services Grid */}
        <section className="services-list-section">
          <div className="services-heading">
            <div>
              <span className="services-section-label">WHAT WE OFFER</span>
              <h2>
                Explore Our <span>Services</span>
              </h2>
            </div>

            <p>
              Thoughtfully designed beauty experiences to help you look and feel your best.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="services-page-card" key={service.number}>
                <div className="service-image-wrapper">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="service-number">{service.number}</span>
                  <div className="service-image-overlay" />
                </div>

                <div className="service-card-content">
                  <span className="service-category">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <button
                    type="button"
                    onClick={() => openBooking(service.title)}
                    className="service-book-link"
                  >
                    Enquire Now <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bridal Highlight */}
        <section className="services-bridal">
          <div className="services-bridal-image">
            <img src={serviceBridal} alt="Bridal beauty and makeup" loading="lazy" />
          </div>

          <div className="services-bridal-content">
            <span className="services-section-label">YOUR SPECIAL MOMENT</span>

            <h2>
              Every Bride Deserves
              <span> Her Dream Look</span>
            </h2>

            <p>
              Your wedding day deserves something extraordinary. Discover our bridal beauty
              experience, thoughtfully designed to complement your personality and special moments.
            </p>

            <Link to="/bridal" className="services-primary-btn">
              Explore Bridal Services
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="services-benefits">
          <div className="services-benefits-heading">
            <span className="services-section-label">THE KUMARI&apos;S DIFFERENCE</span>
            <h2>
              A Beauty Experience
              <span> To Remember</span>
            </h2>
          </div>

          <div className="services-benefits-grid">
            <div className="service-benefit">
              <span className="benefit-icon" aria-hidden="true">
                <Sparkles size={30} />
              </span>
              <h3>Personalized Care</h3>
              <p>Beauty services tailored to individual preferences and requirements.</p>
            </div>

            <div className="service-benefit">
              <span className="benefit-icon" aria-hidden="true">
                <Flower2 size={30} />
              </span>
              <h3>Quality Products</h3>
              <p>Thoughtful product selection for a comfortable beauty care experience.</p>
            </div>

            <div className="service-benefit">
              <span className="benefit-icon" aria-hidden="true">
                <Heart size={30} />
              </span>
              <h3>Comfort &amp; Relaxation</h3>
              <p>Enjoy a welcoming atmosphere where you can relax and feel cared for.</p>
            </div>

            <div className="service-benefit">
              <span className="benefit-icon" aria-hidden="true">
                <Star size={30} />
              </span>
              <h3>Beauty With Care</h3>
              <p>Attention to detail and a commitment to making every visit special.</p>
            </div>
          </div>
        </section>

        {/* Appointment CTA */}
        <section
          className="services-appointment"
          style={{ '--services-cta-bg': `url(${serviceBeauty})` }}
        >
          <div className="services-appointment-content">
            <span className="services-section-label">YOUR BEAUTY JOURNEY STARTS HERE</span>

            <h2>
              Ready to Experience
              <span> Something Beautiful?</span>
            </h2>

            <p>
              Get in touch with Kumari&apos;s Beauty Clinic and discover the right beauty
              experience for you.
            </p>

            <button
              type="button"
              onClick={() => openBooking('')}
              className="services-primary-btn"
            >
              Book Your Appointment
              <span aria-hidden="true">↗</span>
            </button>
          </div>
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

export default Services;
