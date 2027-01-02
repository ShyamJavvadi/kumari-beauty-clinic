import { useState, useCallback, lazy, Suspense } from 'react';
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
import PageMeta from '../components/PageMeta.jsx';

const BookingModal = lazy(() => import('../components/BookingModal.jsx'));
const LightboxModal = lazy(() => import('../components/LightboxModal.jsx'));

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [hasOpenedBooking, setHasOpenedBooking] = useState(false);
  const [bookingService, setBookingService] = useState('');
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });
  const [hasOpenedLightbox, setHasOpenedLightbox] = useState(false);

  const openBooking = useCallback((serviceName = '') => {
    setBookingService(serviceName);
    setHasOpenedBooking(true);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const openLightbox = useCallback((items, index) => {
    setHasOpenedLightbox(true);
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
      <PageMeta
        title="Kumari's Beauty Clinic — Where Beauty Meets Elegance"
        description="Where beauty meets care, confidence and elegance. Experience personalised facial treatments, skin care, hair care, bridal artistry, and luxury beauty care at Kumari's Beauty Clinic."
        path="/"
      />

      <Navbar onBookClick={() => openBooking('')} />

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

      {hasOpenedBooking && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={bookingOpen}
            initialService={bookingService}
            onClose={closeBooking}
          />
        </Suspense>
      )}

      {hasOpenedLightbox && (
        <Suspense fallback={null}>
          <LightboxModal
            items={lightboxState.items}
            currentIndex={lightboxState.index}
            onClose={closeLightbox}
            onNavigate={navigateLightbox}
          />
        </Suspense>
      )}
    </div>
  );
}
