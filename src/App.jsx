import { lazy, Suspense, useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useRevealOnScroll } from './hooks/useRevealOnScroll.js';
import ErrorBoundary from './components/ErrorBoundary.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Bridal = lazy(() => import('./pages/Bridal.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const Testimonials = lazy(() => import('./pages/Testimonials.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '60svh',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: 'var(--color-warm-ivory)',
        color: 'var(--color-royal-burgundy)',
        fontFamily: 'var(--font-display)',
        fontSize: '1.25rem',
        letterSpacing: '0.04em',
      }}
      role="status"
      aria-live="polite"
    >
      Loading&hellip;
    </div>
  );
}

function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;

    const update = () => {
      rafId = null;
      const bar = barRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={barRef} className="scroll-progress__bar" />
    </div>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();
  useRevealOnScroll(location.pathname);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollProgressBar />
      <div key={`sweep-${location.pathname}`} className="route-sweep" aria-hidden="true" />
      <ScrollManager />
      <div key={location.pathname} className="route-transition">
        <ErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<Services />} />
              <Route path="/bridal" element={<Bridal />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>
    </>
  );
}
