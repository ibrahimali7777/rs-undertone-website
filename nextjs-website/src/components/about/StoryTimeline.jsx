"use client";

import { motion, useTransform } from "motion/react";
import { useRef } from "react";
import { story } from "@/data/about";
import useScrollProgress from "@/lib/useScrollProgress";

function Moment({ year, title, text, index, progress }) {
  const place = index / (story.length - 1);
  const reached = useTransform(progress, [Math.max(0, place - 0.08), Math.max(0.001, place)], [0, 1]);
  const opacity = useTransform(reached, [0, 1], [0.45, 1]);
  const yearStyle = "pt-1.25 font-mono tracking-[0.04em] text-muted";
  return (
    <li className="grid grid-cols-[28px_1fr] gap-x-4 pb-10 last:pb-0 @min-[480px]:grid-cols-[112px_28px_1fr] @min-[480px]:gap-x-7 @min-[480px]:pb-14 @min-[480px]:last:pb-0">
      <motion.p className={`${yearStyle} text-[13px] @max-[480px]:hidden`} style={{ opacity }}>
        {year}
      </motion.p>
      <span className="relative mt-1.5 size-3.25 justify-self-center rounded-full border border-[#c9d3e0] bg-page">
        <motion.span className="absolute inset-0.5 rounded-full bg-blue" style={{ opacity: reached, scale: reached }} />
      </span>
      <motion.div style={{ opacity }}>
        <p className={`${yearStyle} mb-2 text-[12px] @min-[480px]:hidden`}>{year}</p>
        <h3 className="text-[20px] leading-[1.3] font-semibold tracking-[-0.01em] @min-[480px]:text-[22px]">{title}</h3>
        <p className="mt-2.5 max-w-130 text-[17px] leading-[1.65] text-pretty text-body">{text}</p>
      </motion.div>
    </li>
  );
}

/** Four moments on a line that fills while you scroll. */
export default function StoryTimeline() {
  const ref = useRef(null);
  const progress = useScrollProgress(ref, ["start 0.75", "end 0.55"], { stiffness: 90, damping: 24, mass: 0.5 });
  return (
    <div ref={ref} className="@container">
      <div className="relative">
        <div className="absolute inset-y-2.5 left-[13.5px] w-px bg-line @min-[480px]:left-[153.5px]" aria-hidden="true">
          <motion.div
            className="absolute -left-[0.5px] h-full w-0.5 origin-top rounded-xs bg-[linear-gradient(180deg,#7db8ff,#2459c9)]"
            style={{ scaleY: progress }}
          />
        </div>
        <ol className="relative">
          {story.map((moment, i) => (
            <Moment key={moment.year} {...moment} index={i} progress={progress} />
          ))}
        </ol>
      </div>
    </div>
  );
}
