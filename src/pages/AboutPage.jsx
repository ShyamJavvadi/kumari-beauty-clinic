import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Heart, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BookingModal from '../components/BookingModal.jsx';
import PageMeta from '../components/PageMeta.jsx';
import clinicInterior from '../assets/clinic-interior.webp';
import heroPortrait from '../assets/hero-portrait.webp';
import serviceHaircare from '../assets/service-haircare.webp';
import serviceFacial from '../assets/service-facial.webp';
import './AboutPage.css';

const teamMembers = [
  {
    name: '[Founder Name Placeholder]',
    role: 'FOUNDER & LEAD BEAUTY SPECIALIST',
    description:
      'Editable bio placeholder detailing specialist focus in bridal artistry and skin care consultations.',
    image: heroPortrait,
    alt: 'Founder and Lead Aesthetician placeholder portrait',
  },
  {
    name: '[Senior Stylist Placeholder]',
    role: 'SENIOR HAIR & STYLING SPECIALIST',
    description:
      'Editable bio placeholder covering hair care, botanical gloss treatments, and occasion styling.',
    image: serviceHaircare,
    alt: 'Senior Hair Stylist placeholder portrait',
  },
  {
    name: '[Skin Therapist Placeholder]',
    role: 'FACIAL & WELLNESS THERAPIST',
    description:
      'Editable bio placeholder highlighting customised facials and restorative spa rituals.',
    image: serviceFacial,
    alt: 'Skin Care Therapist placeholder image',
  },
];

export default function AboutPage() {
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
    <div className="about-page">
      <PageMeta
        title="About Us — Kumari's Beauty Clinic"
        description="Learn about Kumari's Beauty Clinic, our serene women-centred beauty philosophy, personalised care approach, and specialist team."
        path="/about"
      />
      <Navbar onBookClick={() => openBooking('')} />

      <main id="main-content">
        {/* ABOUT HERO */}
        <section className="about-hero">
          <div className="container">
            <span className="about-eyebrow">ABOUT KUMARI&apos;S BEAUTY CLINIC</span>
            <h1>Graceful Care, Rooted in Trust</h1>
            <p>
              A calm women&apos;s beauty salon and clinic where thoughtful artistry meets unhurried
              hospitality.
            </p>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="about-story-band">
          <div className="container about-story">
            <div className="about-story-image">
              <img src={clinicInterior} alt="Inside Kumari's Beauty Clinic" />
            </div>

            <div className="about-story-content">
              <span className="about-eyebrow">OUR STORY</span>
              <h2>About the Clinic</h2>
              <p>
                [Editable Clinic Story Placeholder] Founded with a vision to offer women a
                peaceful, private sanctuary for hair, skin, and bridal care, Kumari&apos;s Beauty
                Clinic brings together serene interiors and attentive one-on-one consultations.
              </p>
              <p>
                [Editable History Placeholder] Replace this section with your clinic&apos;s
                founding story, milestone moments, and local community roots.
              </p>
            </div>
          </div>
        </section>

        {/* BEAUTY PHILOSOPHY */}
        <section className="about-philosophy">
          <div className="container about-philosophy-grid">
            <div className="philosophy-card">
              <span className="philosophy-icon" aria-hidden="true">
                <Sparkles size={22} />
              </span>
              <h2>Beauty Philosophy</h2>
              <p>
                We believe beauty care should enhance your natural radiance rather than mask it.
                Every facial, hair treatment, and makeup look is designed to leave you feeling
                poised, comfortable, and confident in your own skin.
              </p>
            </div>

            <div className="philosophy-card">
              <span className="philosophy-icon" aria-hidden="true">
                <Heart size={22} />
              </span>
              <h2>Our Approach to Customer Care</h2>
              <p>
                From the moment you arrive, your comfort guides the session. We take time to
                understand your preferences, sensitivities, and goals before recommending any
                service or routine.
              </p>
            </div>
          </div>
        </section>

        {/* TEAM INTRODUCTION */}
        <section className="about-team">
          <div className="container">
            <div className="about-team-heading">
              <span className="about-eyebrow">MEET THE SPECIALISTS</span>
              <h2>Team Introduction</h2>
              <p>
                Update team names, roles, and verified qualifications below as your clinic profile
                is finalised.
              </p>
            </div>

            <div className="team-grid">
              {teamMembers.map((member) => (
                <article className="team-card" key={member.name}>
                  <div className="team-image">
                    <img src={member.image} alt={member.alt} loading="lazy" />
                  </div>

                  <div className="team-card-content">
                    <h3>{member.name}</h3>
                    <span className="team-role">{member.role}</span>
                    <p>{member.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="about-cta">
          <div className="container about-cta__inner">
            <h2>Experience Kumari&apos;s Beauty Clinic</h2>
            <p>
              Explore our curated services on the Home Page or request your private consultation
              directly.
            </p>
            <div className="about-cta__actions">
              <button
                type="button"
                onClick={() => openBooking('')}
                className="btn btn-ivory btn-lg"
              >
                <CalendarDays size={16} aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>
              <Link to="/services" className="btn btn-outline-light btn-lg">
                <span>Explore Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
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
