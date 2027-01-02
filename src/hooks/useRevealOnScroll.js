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
 * across inner pages) as they enter the viewport. Also watches dynamically
 * mounted elements (e.g. after React.lazy Suspense resolves) and respects
 * `prefers-reduced-motion`.
 */
export function useRevealOnScroll(triggerKey = '') {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canObserve = !prefersReduced && 'IntersectionObserver' in window;
    const observed = new WeakSet();

    const observer = canObserve
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.01, rootMargin: '0px 0px -16px 0px' }
        )
      : null;

    const enhanceAndObserve = (root = document) => {
      if (!root.querySelectorAll) return;

      const autoNodes = root.querySelectorAll(AUTO_REVEAL_SELECTOR);
      autoNodes.forEach((el, idx) => {
        if (!el.classList.contains('reveal')) {
          el.classList.add('reveal');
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

      const candidates = new Set(root.querySelectorAll('.reveal'));
      if (root instanceof Element && root.classList.contains('reveal')) {
        candidates.add(root);
      }

      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      candidates.forEach((el) => {
        if (el.classList.contains('is-visible')) return;

        if (!observer) {
          el.classList.add('is-visible');
          return;
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < viewportHeight && rect.bottom > 0) {
          el.classList.add('is-visible');
          return;
        }
        if (rect.bottom <= 0) {
          el.classList.add('is-visible');
          return;
        }

        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    enhanceAndObserve(document);

    const mountRoot = document.getElementById('root') || document.body;
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.addedNodes.length === 0) continue;
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            enhanceAndObserve(node);
          }
        });
      }
    });

    mutationObserver.observe(mountRoot, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      if (observer) observer.disconnect();
    };
  }, [triggerKey]);
}
