"use client";

import { motion, useTransform } from "motion/react";
import { useRef } from "react";
import useScrollProgress from "@/lib/useScrollProgress";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mr-[0.26em] inline-block text-[#c3cedd]">
      {children}
      <motion.span className="absolute top-0 left-0 text-ink" style={{ opacity }} aria-hidden="true">
        {children}
      </motion.span>
    </span>
  );
}

/** Large text whose words turn dark one after the other while you scroll. */
export default function ScrollWords({ children }) {
  const ref = useRef(null);
  const progress = useScrollProgress(ref, ["start 0.85", "end 0.5"], { stiffness: 120, damping: 28, mass: 0.4 });
  const words = children.split(" ");
  return (
    <div className="@container">
      <p ref={ref} className="text-[clamp(26px,5.263cqw,52px)] leading-[1.22] font-medium tracking-[-0.02em]">
        {words.map((word, i) => (
          <Word key={i} progress={progress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}>
            {word}
          </Word>
        ))}
      </p>
    </div>
  );
}
