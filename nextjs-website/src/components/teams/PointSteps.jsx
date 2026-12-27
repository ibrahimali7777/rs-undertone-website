"use client";

import { useState } from "react";
import ProgressBar from "@/components/ui/ProgressBar";

const barHeights = [10, 18, 26, 14, 22, 30, 16, 24, 12, 20];

/** Three cards next to each other. The open one is wide and dark. Every five seconds the next one opens. */
export default function PointSteps({ points }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <div className="@container" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex flex-col gap-3 @min-[760px]:flex-row @min-[760px]:gap-4">
        {points.map(({ title, text }, i) => {
          const open = i === active;
          return (
            <button
              key={title}
              type="button"
              aria-expanded={open}
              className={`relative flex min-w-0 flex-col justify-between gap-4.5 overflow-hidden rounded-3xl border border-line bg-white p-5.5 text-left [transition:flex_.65s_var(--ease-out-soft),color_.4s] @min-[760px]:min-h-82.5 @min-[760px]:gap-6 @min-[760px]:p-7 ${open ? "cursor-default text-white @min-[760px]:flex-[2.4_1_0px]" : "@min-[760px]:flex-[1_1_0px]"}`}
              onClick={() => setActive(i)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
            >
              <span
                className={`absolute -inset-px bg-[radial-gradient(130%_100%_at_50%_120%,#2459c9_0%,#0a1f4d_52%,#030a1f_100%)] transition-opacity duration-500 ${open ? "" : "opacity-0"}`}
              />
              <span className="relative flex items-center justify-between gap-3">
                <span
                  className={`font-mono text-[12px] tracking-[0.04em] transition-colors duration-400 ${open ? "text-white/75" : "text-muted"}`}
                >
                  0{i + 1}
                </span>
                <span className="flex h-7.5 items-center gap-0.75" aria-hidden="true">
                  {barHeights.map((height, bar) => (
                    <span
                      key={bar}
                      className={`w-0.75 rounded-full transition-colors duration-400 ${bar > 6 ? "@max-[760px]:hidden" : ""} ${open ? "bg-cyan" : "bg-line"}`}
                      style={{
                        height,
                        opacity: open ? 1 - Math.abs(bar - 4.5) * 0.09 : 1,
                        animation: open
                          ? `bars ${0.9 + (bar % 4) * 0.22}s ease-in-out ${bar * 0.07}s infinite`
                          : "none",
                      }}
                    />
                  ))}
                </span>
              </span>
              <span className="relative">
                <span className="block text-[20px] leading-[1.2] font-medium tracking-[-0.02em] text-balance @min-[760px]:text-[24px]">
                  {title}
                </span>
                <span
                  className={`grid ${open ? "grid-rows-[1fr] [transition:grid-template-rows_.55s_var(--ease-out-soft),opacity_.5s_.2s]" : "grid-rows-[0fr] opacity-0 [transition:grid-template-rows_.55s_var(--ease-out-soft),opacity_.15s]"}`}
                >
                  <span className="overflow-hidden">
                    <span className="block max-w-115 pt-2.5 text-[17px] leading-[1.5] text-pretty text-white/84">
                      {text}
                    </span>
                  </span>
                </span>
              </span>
              {open && (
                <ProgressBar
                  paused={paused}
                  onDone={() => setActive((active + 1) % points.length)}
                  className="h-0.75 bg-cyan"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
