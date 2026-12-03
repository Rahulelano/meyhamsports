import { useEffect } from 'react';

/**
 * Initializes an IntersectionObserver that detects when sections or elements
 * with the `.reach-animate` or `.section` class enter the viewport, adding
 * `.is-reached` to trigger smooth running-word and reveal animations.
 */
export function useScrollAnimation() {
  useEffect(() => {
    const selector = '.reach-animate, .section, .intro-section, .training-preview-section, .page-hero, .quick-stats-section';
    const elements = document.querySelectorAll(selector);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-reached');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  });
}
