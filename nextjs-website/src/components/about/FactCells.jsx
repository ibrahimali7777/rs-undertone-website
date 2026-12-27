"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import useSeen from "@/components/ui/useSeen";
import { facts } from "@/data/about";

/** Number that counts up from zero as soon as `start` is true. */
function CountUp({ to, start }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!start) return;
    const counter = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        if (ref.current) ref.current.textContent = Math.round(value);
      },
    });
    return () => counter.stop();
  }, [start, to]);
  return <span ref={ref}>0</span>;
}

export default function FactCells() {
  const ref = useRef(null);
  const seen = useSeen(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className="@container">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line @max-[300px]:grid-cols-1 @min-[820px]:grid-cols-4">
        {facts.map(({ value, after, text }, i) => (
          <div
            key={text}
            className="flex min-w-0 flex-col gap-3.5 bg-white px-4.5 py-5.5 @min-[480px]:px-6 @min-[480px]:py-7 @min-[820px]:px-8 @min-[820px]:py-9"
          >
            <div className="flex items-center justify-between" aria-hidden="true">
              <span className="font-mono text-[12px] tracking-[0.04em] text-muted">0{i + 1}</span>
              <span
                className={`h-0.5 w-9 origin-left rounded-xs bg-blue transition-transform duration-900 ease-out-soft ${seen ? "" : "scale-x-0"}`}
                style={{ transitionDelay: `${i * 0.15}s` }}
              />
            </div>
            <dd className="text-[38px] leading-none font-medium tracking-[-0.03em] tabular-nums @min-[480px]:text-[44px] @min-[820px]:text-[60px]">
              <CountUp to={value} start={seen} />
              {after}
            </dd>
            <dt className="text-[16px] leading-[1.5] text-body">{text}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
