import { useEffect, useRef, useState } from 'react';
import { X, CalendarDays, CheckCircle2, Info } from 'lucide-react';
import { SERVICE_OPTIONS } from '../data/homeData.js';
import {
  sanitizeText,
  sanitizeMultiline,
  sanitizePhone,
  isValidEmail,
  isValidPhone,
} from '../utils/sanitize.js';
import './BookingModal.css';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: '',
  date: '',
  notes: '',
};

export default function BookingModal({ isOpen, initialService, onClose }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [sanitizedSummary, setSanitizedSummary] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setForm({
        ...INITIAL_FORM,
        service: initialService || SERVICE_OPTIONS[0],
      });
      setSanitizedSummary(null);
      setErrors({});
      setSubmitted(false);
      document.body.classList.add('modal-open');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      document.body.classList.remove('modal-open');
      if (dialog.open) {
        dialog.close();
      }
    }

    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen, initialService]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateAndSanitize = () => {
    const clean = {
      name: sanitizeText(form.name, 80),
      phone: sanitizePhone(form.phone),
      email: sanitizeText(form.email, 254),
      service: SERVICE_OPTIONS.includes(form.service) ? form.service : '',
      date: sanitizeText(form.date, 10),
      notes: sanitizeMultiline(form.notes, 600),
    };

    const nextErrors = {};
    if (clean.name.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!isValidPhone(clean.phone)) {
      nextErrors.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    if (clean.email && !isValidEmail(clean.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!clean.service) {
      nextErrors.service = 'Please select a service.';
    }
    if (!clean.date || clean.date < todayStr) {
      nextErrors.date = 'Please choose a valid upcoming date.';
    }

    return { clean, nextErrors };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { clean, nextErrors } = validateAndSanitize();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSanitizedSummary(clean);
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="booking-modal"
      aria-labelledby="booking-modal-title"
      aria-modal="true"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="booking-modal__panel">
        <header className="booking-modal__header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              Private Session Request
            </span>
            <h2 id="booking-modal-title" className="headline-sm booking-modal__title">
              Book Your Appointment
            </h2>
          </div>
          <button
            type="button"
            className="booking-modal__close"
            onClick={onClose}
            aria-label="Close appointment dialog"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {submitted && sanitizedSummary ? (
          <div className="booking-modal__success" role="status" aria-live="polite">
            <CheckCircle2 size={44} className="booking-modal__success-icon" aria-hidden="true" />
            <h3 className="headline-sm">Request Preview Captured</h3>
            <p className="body-md">
              Thank you, <strong>{sanitizedSummary.name}</strong>. Your enquiry for{' '}
              <strong>{sanitizedSummary.service}</strong> on{' '}
              <strong>{sanitizedSummary.date}</strong> has passed form validation.
            </p>
            <div className="booking-modal__notice">
              <Info size={16} aria-hidden="true" />
              <span>
                Placeholder booking flow: no backend appointment has been saved yet. Connect this
                form to your clinic scheduling API or WhatsApp concierge to confirm bookings.
              </span>
            </div>
            <button type="button" className="btn btn-primary btn-lg" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="booking-modal__form" onSubmit={handleSubmit} noValidate>
            <div className="booking-modal__notice">
              <Info size={16} aria-hidden="true" />
              <span>
                This booking form is a front-end preview. Requests are validated locally and not
                yet stored on a server.
              </span>
            </div>

            <div className="booking-modal__grid">
              <div className="field">
                <label htmlFor="booking-name">Full Name *</label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                />
                {errors.name && (
                  <span id="booking-name-error" className="field__error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="booking-phone">Mobile Number *</label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={20}
                  placeholder="+91 00000 00000"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                />
                {errors.phone && (
                  <span id="booking-phone-error" className="field__error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="booking-service">Service *</label>
                <select
                  id="booking-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'booking-service-error' : undefined}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span id="booking-service-error" className="field__error" role="alert">
                    {errors.service}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="booking-date">Preferred Date *</label>
                <input
                  id="booking-date"
                  name="date"
                  type="date"
                  min={todayStr}
                  value={form.date}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'booking-date-error' : undefined}
                />
                {errors.date && (
                  <span id="booking-date-error" className="field__error" role="alert">
                    {errors.date}
                  </span>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="booking-email">Email Address (Optional)</label>
              <input
                id="booking-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'booking-email-error' : undefined}
              />
              {errors.email && (
                <span id="booking-email-error" className="field__error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="booking-notes">Notes or Preferences (Optional)</label>
              <textarea
                id="booking-notes"
                name="notes"
                rows={3}
                maxLength={600}
                placeholder="Share skin concerns, event details, or preferred timing..."
                value={form.notes}
                onChange={handleChange}
              />
            </div>

            <div className="booking-modal__footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-lg">
                <CalendarDays size={16} aria-hidden="true" />
                <span>Submit Appointment Request</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
