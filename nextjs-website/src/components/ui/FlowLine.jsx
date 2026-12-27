"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

/** Blue light that travels along a line while you scroll past it. */
export default function FlowLine() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6 });
  const left = useTransform(progress, [0, 1], ["-25%", "100%"]);
  const opacity = useTransform(progress, [0, 0.08, 0.92, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute top-0 h-full w-65 rounded-xs bg-[linear-gradient(90deg,#d8f4ff00_0%,#d8f4ff_18%,#7db8ff_55%,#2459c9_100%)]"
        style={{ left, opacity }}
      />
    </div>
  );
}
