import { useEffect, useState } from "react";

/** Counts up every `milliseconds` while the element is on screen. Drives the typing and talking demos. */
export default function useTicker(ref, milliseconds) {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(() => setTicks((count) => count + 1), milliseconds);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [ref, milliseconds]);
  return ticks;
}
