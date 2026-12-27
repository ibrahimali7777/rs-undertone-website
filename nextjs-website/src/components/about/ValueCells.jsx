"use client";

import { useState } from "react";
import { values } from "@/data/about";

const barHeights = [8, 16, 24, 14, 20, 10];

/** Three rules. A dark blue sheet slides up behind the one under the mouse. */
export default function ValueCells() {
  const [active, setActive] = useState(0);
  return (
    <div className="@container">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line @min-[720px]:grid-cols-3">
        {values.map(({ title, text }, i) => {
          const on = i === active;
          return (
            <div
              key={title}
              className="relative flex min-w-0 cursor-default flex-col justify-between gap-10 overflow-hidden bg-white px-6 py-7 @min-[720px]:min-h-70 @min-[720px]:px-8 @min-[720px]:pt-9 @min-[720px]:pb-10"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <div
                className={`absolute inset-0 bg-[linear-gradient(180deg,#030a1f_0%,#0a1f4d_62%,#2459c9_135%)] transition-transform duration-550 ease-out-soft ${on ? "" : "translate-y-[101%]"}`}
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between" aria-hidden="true">
                <div className="flex h-6.5 items-center gap-0.75">
                  {barHeights.map((height, bar) => (
                    <span
                      key={bar}
                      className={`w-0.75 rounded-xs transition-[height,background-color] duration-300 ${on ? "bg-sky [--low:0.4]" : "bg-blue"}`}
                      style={{
                        height: on ? height : height / 2,
                        animation: on ? `bars 1.3s ${bar * 0.09}s ease-in-out infinite` : "none",
                      }}
                    />
                  ))}
                </div>
                <span
                  className={`font-mono text-[12px] tracking-[0.04em] transition-colors duration-300 ${on ? "text-night-text" : "text-muted"}`}
                >
                  0{i + 1}
                </span>
              </div>
              <div className="relative">
                <h3
                  className={`text-[24px] leading-[1.25] font-semibold tracking-[-0.015em] transition-colors duration-300 ${on ? "text-white" : ""}`}
                >
                  {title}
                </h3>
                <p
                  className={`mt-3 max-w-80 text-[16px] leading-[1.6] text-balance transition-colors duration-300 ${on ? "text-night-text" : "text-body"}`}
                >
                  {text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
