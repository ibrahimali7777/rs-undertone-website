"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/data/home";
import { blues } from "@/lib/color";

/** Four steps on a line. The line fills while you scroll, and each step lights up when the line reaches it. */
export default function ScrollSteps() {
  const boxRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const [reached, setReached] = useState(1);

  useEffect(() => {
    let frame = 0;
    let progress = 0;
    let target = 0;

    function show() {
      if (!boxRef.current) return; // the visitor is just leaving the page
      fillRef.current.style.setProperty("--progress", `${progress * 100}%`);
      const track = trackRef.current.getBoundingClientRect();
      const vertical = track.height > track.width;
      const end = progress * (vertical ? track.height : track.width) + 2;
      const passed = [...boxRef.current.querySelectorAll("[data-step]")].filter((step) => {
        const circle = step.getBoundingClientRect();
        return vertical
          ? circle.top + circle.height / 2 - track.top <= end
          : circle.left + circle.width / 2 - track.left <= end;
      });
      setReached(passed.length);
    }
    function move() {
      progress += (target - progress) * 0.12;
      const arrived = Math.abs(target - progress) < 0.002;
      if (arrived) progress = target;
      show();
      frame = arrived ? 0 : requestAnimationFrame(move);
    }
    function onScroll() {
      if (!boxRef.current) return;
      const box = boxRef.current.getBoundingClientRect();
      const screen = window.innerHeight;
      target = Math.min(1, Math.max(0, (screen * 0.8 - box.top) / (box.height + screen * 0.25)));
      frame ||= requestAnimationFrame(move);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={boxRef} className="@container relative">
      <div
        ref={trackRef}
        className="absolute rounded-xs bg-line-strong @max-[720px]:top-5.5 @max-[720px]:bottom-0 @max-[720px]:left-5.25 @max-[720px]:w-0.5 @min-[720px]:top-5.25 @min-[720px]:right-0 @min-[720px]:left-5.5 @min-[720px]:h-0.5"
      >
        <div
          ref={fillRef}
          className="rounded-xs shadow-[0_0_12px_#2459c9] @max-[720px]:h-(--progress) @max-[720px]:w-full @max-[720px]:bg-[linear-gradient(180deg,#2459c9,#7db8ff,#5ad1ff,#4f86f7,#9cc8ff,#0a1f4d)] @min-[720px]:h-full @min-[720px]:w-(--progress) @min-[720px]:bg-[linear-gradient(90deg,#2459c9,#7db8ff,#5ad1ff,#4f86f7,#9cc8ff,#0a1f4d)]"
          style={{ "--progress": "0%" }}
        />
      </div>
      <ol className="relative grid gap-8 @min-[720px]:grid-cols-4">
        {steps.map(({ title, text }, i) => {
          const on = i < reached;
          return (
            <li key={title} className="@max-[720px]:flex @max-[720px]:gap-4.5">
              <span
                data-step
                className={`relative flex size-11 shrink-0 items-center justify-center rounded-full border font-mono text-[13px] transition-all duration-450 ease-out-soft ${on ? "border-ink bg-ink text-white" : "scale-92 border-line-strong bg-white text-muted"}`}
                style={{
                  boxShadow: on
                    ? `0 0 0 5px ${blues[i]}33, 0 10px 20px -8px ${blues[i]}`
                    : "0 0 0 0 transparent, 0 0 0 0 transparent",
                }}
              >
                0{i + 1}
              </span>
              <div
                className={`transition duration-500 ease-out-soft @max-[720px]:mt-2 @min-[720px]:mt-6.5 @min-[720px]:pr-3 ${on ? "" : "translate-y-2 opacity-38"}`}
              >
                <h3 className="text-[20px] leading-[1.25] font-medium tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-body">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
