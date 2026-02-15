import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to track scroll position
 * Throttled for performance optimization
 * 
 * @param {number} throttleMs - Throttle delay in milliseconds (default: 100)
 * @returns {number} Current scroll position
 */
export const useScrollPosition = (throttleMs = 100) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const updatePosition = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setScrollPosition(window.pageYOffset || document.documentElement.scrollTop);
      }, throttleMs);
    };

    window.addEventListener('scroll', updatePosition, { passive: true });
    updatePosition();

    return () => {
      window.removeEventListener('scroll', updatePosition);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [throttleMs]);

  return scrollPosition;
};

export default { useScrollPosition };
