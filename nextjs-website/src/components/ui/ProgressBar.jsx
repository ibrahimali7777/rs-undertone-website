"use client";

import { useRef } from "react";
import useSeen from "./useSeen";

/**
 * Thin line that fills up at the bottom of the active tab. When it is full, `onDone` opens the next tab.
 * It waits while `paused` (mouse on the tabs) or while it is off screen.
 */
export default function ProgressBar({ seconds = 5, paused, onDone, className = "" }) {
  const ref = useRef(null);
  const seen = useSeen(ref);
  return (
    <span ref={ref} className="absolute inset-x-0 bottom-0 block" aria-hidden="true">
      <span
        className={`block ${className}`}
        style={{
          animation: `fill-width ${seconds}s linear both`,
          animationPlayState: paused || !seen ? "paused" : "running",
        }}
        onAnimationEnd={onDone}
      />
    </span>
  );
}
