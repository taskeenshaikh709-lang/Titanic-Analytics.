import { useCallback, useEffect, useState } from 'react';

export function useReveal(threshold = 0.01) {
  const [node, setNode] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const ref = useCallback((element) => {
    if (element) {
      setNode(element);
    }
  }, []);

  useEffect(() => {
    if (!node || isVisible) return;

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.98) {
      setIsVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, isVisible, threshold]);

  return { ref, isVisible };
}
