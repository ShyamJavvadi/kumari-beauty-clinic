import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BookingModal from '../components/BookingModal.jsx';
import PageMeta from '../components/PageMeta.jsx';
import {
  sanitizeText,
  sanitizeMultiline,
  sanitizePhone,
  isValidEmail,
  isValidPhone,
} from '../utils/sanitize.js';
import clinicInterior from '../assets/clinic-interior.webp';
import './contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('');

  const openBooking = useCallback((serviceName = '') => {
    setBookingService(serviceName);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setStatus('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanName = sanitizeText(formData.name, 80);
    const cleanEmail = sanitizeText(formData.email, 254);
    const cleanPhone = sanitizePhone(formData.phone);
    const cleanMessage = sanitizeMultiline(formData.message, 1000);

    if (cleanName.length < 2) {
      setStatus('Please enter your full name.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setStatus('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setStatus('Please enter a valid 10–15 digit phone number.');
      return;
    }
    if (!formData.service) {
      setStatus('Please select a service.');
      return;
    }
    if (cleanMessage.length < 5) {
      setStatus('Please enter a brief message.');
      return;
    }

    setFormData({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      service: formData.service,
      message: cleanMessage,
    });
    setStatus(
      'Your enquiry passed validation, but online submission has not been connected yet. Please contact the clinic directly.'
    );
  };

  return (
    <div className="contact-page">
      <PageMeta
        title="Contact Us — Kumari's Beauty Clinic"
        description="Get in touch with Kumari's Beauty Clinic to enquire about facial, skin, hair, or bridal makeup services and appointment availability."
        path="/contact"
      />
      <Navbar onBookClick={() => openBooking('')} />

      <main id="main-content">
        {/* Hero */}
        <section
          className="contact-hero"
          style={{ '--contact-hero-bg': `url(${clinicInterior})` }}
        >
          <div className="contact-hero-overlay" />
          <div className="contact-hero-content">
            <span>WE WOULD LOVE TO HEAR FROM YOU</span>
            <h1>
              Let&apos;s Start a <i>Conversation</i>
            </h1>
            <p>
              Your beauty journey begins with a simple conversation. Get in touch with
              Kumari&apos;s Beauty Clinic.
            </p>
            <a href="#contact-details" className="contact-btn">
              Get In Touch ↓
            </a>
          </div>
        </section>

        {/* Introduction */}
        <section className="contact-intro">
          <span className="contact-label">CONTACT KUMARI&apos;S</span>
          <h2>
            We&apos;re Here for Your <span>Beauty Journey</span>
          </h2>
          <p>
            Whether you want to enquire about our services, plan your bridal look or schedule an
            appointment, we are happy to hear from you.
          </p>
        </section>

        {/* Contact Information */}
        <section className="contact-details" id="contact-details">
          <div className="contact-info-card">
            <span className="contact-icon">⌖</span>
            <h3>Visit Our Clinic</h3>
            <p>YOUR CLINIC ADDRESS HERE</p>
            <span>Update with your complete business address.</span>
          </div>

          <div className="contact-info-card">
            <span className="contact-icon">☎</span>
            <h3>Call Us</h3>
            <p>YOUR PHONE NUMBER</p>
            <span>Update with your official clinic contact number.</span>
          </div>

          <div className="contact-info-card">
            <span className="contact-icon">✉</span>
            <h3>Email Us</h3>
            <p>YOUR EMAIL ADDRESS</p>
            <span>Update with your official clinic email.</span>
          </div>
        </section>

        {/* Contact Form and Business Hours */}
        <section className="contact-main">
          <div className="contact-form-wrapper">
            <span className="contact-label">SEND AN ENQUIRY</span>
            <h2>
              How Can We <span>Help You?</span>
            </h2>
            <p>Fill in the details below and let us know which service you are interested in.</p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    maxLength={80}
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    maxLength={20}
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    pattern="[0-9+\-\s()]{10,20}"
                    title="Enter a valid phone number"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-service">Interested Service *</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="Facial Treatments">Facial Treatments</option>
                    <option value="Skin Care">Skin Care</option>
                    <option value="Hair Care">Hair Care</option>
                    <option value="Bridal Makeup">Bridal Makeup</option>
                    <option value="Party Makeup">Party Makeup</option>
                    <option value="Beauty Treatments">Beauty Treatments</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  maxLength={1000}
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                Submit Enquiry <span>↗</span>
              </button>

              {status && (
                <p className="contact-form-status" role="status">
                  {status}
                </p>
              )}
            </form>
          </div>

          <aside className="contact-sidebar">
            <div className="contact-hours">
              <span className="contact-label">WHEN TO VISIT</span>
              <h2>
                Business <span>Hours</span>
              </h2>

              <div className="contact-hours-row">
                <span>Monday – Saturday</span>
                <span>ADD TIMINGS</span>
              </div>

              <div className="contact-hours-row">
                <span>Sunday</span>
                <span>ADD TIMINGS</span>
              </div>

              <div className="contact-hours-note">
                Please contact the clinic to confirm availability before visiting.
              </div>
            </div>

            <div className="contact-sidebar-cta">
              <span className="contact-icon">♡</span>
              <h3>Let&apos;s Make You Feel Beautiful</h3>
              <p>Explore our beauty services and find the experience that suits your needs.</p>
              <Link to="/services">Explore Services ↗</Link>
            </div>
          </aside>
        </section>

        {/* Location */}
        <section className="contact-location">
          <div className="contact-location-content">
            <span className="contact-label">FIND US</span>
            <h2>
              Visit <span>Kumari&apos;s Beauty Clinic</span>
            </h2>
            <p>
              We look forward to welcoming you. Add your actual clinic location and map embed here.
            </p>
            <div className="contact-map-placeholder">
              <span>⌖</span>
              <h3>Clinic Location</h3>
              <p>Google Maps embed will appear here.</p>
              <small>Replace this section with your clinic&apos;s Google Maps iframe.</small>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="contact-final-cta">
          <span className="contact-label">YOUR BEAUTY JOURNEY STARTS HERE</span>
          <h2>
            We Can&apos;t Wait to <span>Meet You</span>
          </h2>
          <p>
            Connect with Kumari&apos;s Beauty Clinic and take the first step towards your beauty
            experience.
          </p>
          <a href="#contact-details" className="contact-btn">
            Contact Our Clinic ↗
          </a>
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

export default Contact;
