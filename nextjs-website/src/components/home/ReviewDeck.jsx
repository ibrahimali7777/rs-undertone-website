"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import ProgressBar from "@/components/ui/ProgressBar";
import { reviews } from "@/data/home";

const barHeights = [8, 14, 22, 12, 18, 26, 14, 20, 10, 16];

/** List of people next to a large quote. The next person follows after six seconds, unless the mouse is on it. */
export default function ReviewDeck() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const review = reviews[active];

  return (
    <div className="@container" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-3xl border border-line bg-white @min-[760px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
        <div className="flex min-w-0 flex-col @max-[760px]:order-2">
          {reviews.map(({ name, role }, i) => {
            const selected = i === active;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={selected}
                className={`relative flex items-center gap-3.5 border-b border-line px-5 py-4 text-left transition-colors duration-300 last:border-b-0 @min-[760px]:flex-1 @min-[760px]:px-7 @min-[760px]:py-5 ${selected ? "cursor-default bg-page" : ""}`}
                onClick={() => setActive(i)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full border font-mono text-[12px] transition-colors duration-300 ${selected ? "border-transparent bg-blue bg-[linear-gradient(135deg,#2459c9,#7db8ff)] bg-origin-border text-white" : "border-line bg-page text-muted"}`}
                  aria-hidden="true"
                >
                  {name.split(" ").map((word) => word[0])}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[16px] leading-[1.4] font-semibold">{name}</span>
                  <span className="truncate text-[14px] leading-[1.4] text-body">{role}</span>
                </span>
                <span className="flex h-6.5 shrink-0 items-center gap-0.75" aria-hidden="true">
                  {barHeights.map((height, bar) => (
                    <span
                      key={bar}
                      className={`w-0.75 rounded-full transition-colors duration-300 ${bar > 5 ? "@max-[760px]:hidden" : ""} ${selected ? "bg-blue" : "bg-line"}`}
                      style={{
                        height,
                        animation:
                          selected && !paused
                            ? `bars ${0.7 + (bar % 4) * 0.18}s ease-in-out ${bar * 0.06}s infinite`
                            : "none",
                      }}
                    />
                  ))}
                </span>
                {selected && (
                  <ProgressBar
                    seconds={6}
                    paused={paused}
                    onDone={() => setActive((active + 1) % reviews.length)}
                    className="h-0.5 bg-[linear-gradient(90deg,#2459c9,#7db8ff)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex min-h-85 min-w-0 flex-col justify-between gap-7 overflow-hidden bg-[radial-gradient(120%_90%_at_50%_118%,#2459c9_0%,#0a1f4d_52%,#030a1f_100%)] p-6 text-white @min-[760px]:min-h-105 @min-[760px]:p-11">
          <div className="flex items-center justify-between">
            <svg
              className="text-cyan"
              width="34"
              height="26"
              viewBox="0 0 34 26"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M0 26V15.2C0 6.4 4.6 1.3 13 0v5.2c-3.9.9-5.9 3.2-6.1 6.9H13V26H0zm21 0V15.2C21 6.4 25.6 1.3 34 0v5.2c-3.9.9-5.9 3.2-6.1 6.9H34V26H21z" />
            </svg>
            <span className="font-mono text-[12px] tracking-[0.04em] text-white/70 tabular-nums">
              0{active + 1} / 0{reviews.length}
            </span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={active}
              className="flex flex-auto flex-col justify-between gap-7"
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance @min-[760px]:text-[30px]">
                “{review.quote}”
              </blockquote>
              <figcaption className="flex flex-wrap items-end justify-between gap-5 border-t border-white/16 pt-5.5">
                <span className="flex flex-col gap-0.5">
                  <span className="text-[16px] font-semibold">{review.name}</span>
                  <span className="text-[14px] text-white/76">{review.role}</span>
                </span>
                <span className="flex items-baseline gap-2.5">
                  <span className="text-[32px] leading-none font-medium tracking-[-0.03em] tabular-nums @min-[760px]:text-[40px]">
                    {review.stat}
                  </span>
                  <span className="max-w-42.5 text-[14px] leading-[1.4] text-balance text-white/76">
                    {review.statText}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
