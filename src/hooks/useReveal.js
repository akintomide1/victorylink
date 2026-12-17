import { useEffect, useRef } from 'react';

export function useReveal() {
  const elementRef = useRef(null);
  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return elementRef;
}
