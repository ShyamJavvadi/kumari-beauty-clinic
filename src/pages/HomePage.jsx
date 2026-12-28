import { useEffect, useState, useCallback } from 'react';
import Navbar from '../components/Navbar.jsx';
import HeroSection from '../components/HeroSection.jsx';
import WelcomeSection from '../components/WelcomeSection.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import WhyChooseUsSection from '../components/WhyChooseUsSection.jsx';
import BridalSection from '../components/BridalSection.jsx';
import GallerySection from '../components/GallerySection.jsx';
import TestimonialsSection from '../components/TestimonialsSection.jsx';
import AppointmentSection from '../components/AppointmentSection.jsx';
import Footer from '../components/Footer.jsx';
import BookingModal from '../components/BookingModal.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import { NAV_LINKS } from '../data/homeData.js';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll.js';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('home');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('');
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });

  useRevealOnScroll();

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openBooking = useCallback((serviceName = '') => {
    setBookingService(serviceName);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const openLightbox = useCallback((items, index) => {
    setLightboxState({ items, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const navigateLightbox = useCallback((nextIndex) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onBookClick={() => openBooking('')} />

      <main id="main-content">
        <HeroSection onBookClick={() => openBooking('')} />
        <WelcomeSection />
        <ServicesSection onBookService={openBooking} />
        <WhyChooseUsSection />
        <BridalSection onBookBridal={openBooking} />
        <GallerySection onOpenLightbox={openLightbox} />
        <TestimonialsSection />
        <AppointmentSection onBookClick={() => openBooking('')} />
      </main>

      <Footer onBookService={openBooking} />

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={closeBooking}
      />

      <LightboxModal
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </div>
  );
}
