import { useEffect, useState } from "react";

/**
 * Tells whether an element is on screen: null until the first check, then true or false.
 * The null phase matters: the animations are plain CSS, so they already run before JavaScript has loaded.
 */
export default function useSeen(ref, { once = false, amount = 0 } = {}) {
  const [seen, setSeen] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= amount;
        setSeen(visible);
        if (visible && once) observer.disconnect();
      },
      { threshold: amount },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, once, amount]);
  return seen;
}
