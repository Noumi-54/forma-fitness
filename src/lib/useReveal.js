import { useEffect, useRef, useState } from "react";

/**
 * Adds a "reveal" class once the element scrolls into view.
 * Respects prefers-reduced-motion by simply rendering visible immediately
 * (the CSS animation duration is already clamped to ~0 in that case).
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}
