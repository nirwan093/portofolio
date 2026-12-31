import { useState, useEffect, useRef } from 'react';

function getReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useScrollReveal(enabled = true) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => !enabled || getReducedMotion() || typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (!enabled || isVisible) return;

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (event) => {
      if (event.matches) setIsVisible(true);
    };

    motionQuery.addEventListener('change', handleMotionChange);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [enabled, isVisible]);

  return [ref, isVisible];
}
