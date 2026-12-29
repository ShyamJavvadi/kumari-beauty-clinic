import { useEffect } from 'react';

const AUTO_REVEAL_SELECTOR = [
  '.about-story',
  '.about-philosophy-grid > *',
  '.about-team-heading',
  '.team-card',
  '.about-cta__inner',
  '.services-intro',
  '.services-heading',
  '.services-page-card',
  '.services-bridal-image',
  '.services-bridal-content',
  '.services-benefits-heading',
  '.service-benefit',
  '.services-appointment-content',
  '.bridal-intro',
  '.bridal-section-heading',
  '.bridal-card',
  '.bridal-experience-image',
  '.bridal-experience-content',
  '.bridal-cta',
  '.gallery-intro',
  '.gallery-filters',
  '.gallery-cta',
  '.testimonials-intro',
  '.testimonials-heading',
  '.testimonials-page-card',
  '.testimonials-feedback',
  '.testimonials-cta',
  '.contact-intro',
  '.contact-info-card',
  '.contact-form-wrapper',
  '.contact-sidebar',
  '.contact-location-content',
  '.contact-final-cta',
  '.login-placeholder__card',
].join(', ');

/**
 * Adds `.is-visible` to `.reveal` elements (and auto-enhanced content blocks
 * across inner pages) as they enter the viewport. Respects `prefers-reduced-motion`.
 */
export function useRevealOnScroll(triggerKey = '') {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const autoNodes = document.querySelectorAll(AUTO_REVEAL_SELECTOR);

    autoNodes.forEach((el, idx) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        // Subtle stagger for repeated sibling cards
        if (el.parentElement && el.parentElement.children.length > 1) {
          const siblingIndex = Array.from(el.parentElement.children).indexOf(el);
          const delaySlot = (siblingIndex % 4) + 1;
          if (delaySlot > 1 && delaySlot <= 4) {
            el.classList.add(`reveal-delay-${delaySlot - 1}`);
          }
        } else if (idx % 3 === 1) {
          el.classList.add('reveal-delay-1');
        }
      }
    });

    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [triggerKey]);
}
