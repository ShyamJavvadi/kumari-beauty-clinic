import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Phone, Clock, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/homeData.js';
import './AppointmentSection.css';

export default function AppointmentSection({ onBookClick }) {
  return (
    <section id="contact" className="appointment" aria-labelledby="appointment-heading">
      <div className="container">
        <div className="appointment__cta reveal">
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            <span>Private Appointments</span>
            <span className="eyebrow-rule" />
          </span>

          <h2 id="appointment-heading" className="display-md appointment__title">
            Reserve Your Private Session
          </h2>

          <p className="body-lg appointment__lead">
            Schedule your next facial, skin care ritual, hair styling, or bridal consultation at
            Kumari&apos;s Beauty Clinic, or reach our clinic concierge with any questions.
          </p>

          <div className="appointment__actions">
            <button
              type="button"
              onClick={() => onBookClick()}
              className="btn btn-ivory btn-lg"
            >
              <CalendarDays size={16} aria-hidden="true" />
              <span>Book Appointment</span>
            </button>
            <Link to="/contact" className="btn btn-outline-light btn-lg">
              <Mail size={16} aria-hidden="true" />
              <span>Contact Concierge</span>
            </Link>
          </div>
        </div>

        <div className="appointment__cards reveal reveal-delay-1">
          <div className="contact-tile">
            <MapPin size={20} className="contact-tile__icon" aria-hidden="true" />
            <div>
              <h3 className="contact-tile__title">Clinic Address</h3>
              <p className="contact-tile__text">{CONTACT_INFO.address}</p>
              <p className="contact-tile__sub">{CONTACT_INFO.city}</p>
            </div>
          </div>

          <div className="contact-tile">
            <Phone size={20} className="contact-tile__icon" aria-hidden="true" />
            <div>
              <h3 className="contact-tile__title">Phone &amp; WhatsApp</h3>
              <p className="contact-tile__text">{CONTACT_INFO.phone}</p>
              <p className="contact-tile__sub">{CONTACT_INFO.whatsappNote}</p>
            </div>
          </div>

          <div className="contact-tile">
            <Clock size={20} className="contact-tile__icon" aria-hidden="true" />
            <div>
              <h3 className="contact-tile__title">Business Hours</h3>
              <p className="contact-tile__text">{CONTACT_INFO.hours}</p>
              <p className="contact-tile__sub">{CONTACT_INFO.closedNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
