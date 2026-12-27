"use client";

import { useRef } from "react";
import useSeen from "./useSeen";

/**
 * Any element that fades and slides in, once, when it scrolls into view.
 * `y` is how far below its place it starts, `as` is the kind of element (an "a", a "h2", a page link...).
 */
export default function Reveal({
  as: Tag = "div",
  y = 24,
  delay = 0,
  duration = 0.7,
  className = "",
  style,
  ...props
}) {
  const ref = useRef(null);
  // Big blocks may start as soon as a small part is visible, texts a little later
  const seen = useSeen(ref, { once: true, amount: y >= 20 || y === 0 ? 0.1 : 0.2 });

  return (
    <Tag
      ref={ref}
      data-reveal={seen === false ? "waiting" : "play"}
      className={`reveal ${className}`}
      style={{
        "--from": y ? `translateY(${y}px)` : "none",
        animationDuration: `${duration}s`,
        animationTimingFunction: "var(--ease-out-soft)",
        animationDelay: `${delay}s`,
        ...style,
      }}
      {...props}
    />
  );
}
