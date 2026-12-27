"use client";

import { useEffect, useRef } from "react";
import { botPoints, rsPoints } from "@/data/home";

const people = [
  ["MA", "rgba(36, 89, 201, 0.28)"],
  ["DV", "rgba(90, 209, 255, 0.26)"],
  ["PR", "rgba(125, 184, 255, 0.24)"],
  ["JO", "rgba(90, 209, 255, 0.24)"],
];
const small = "font-mono text-[11px] leading-[1.4] tracking-[-0.01em]";

/** The same call, drawn with a meeting bot in it or without. */
function Call({ withBot = false }) {
  return (
    <div className={`absolute inset-0 flex flex-col text-white ${withBot ? "bg-[#17111b]" : "bg-coal"}`}>
      <div className="flex items-center gap-2.5 border-b border-white/8 px-4 py-3">
        <span className="flex gap-1.25" aria-hidden="true">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-white/18" />
          ))}
        </span>
        <span className="text-[13px] font-medium">Weekly sync</span>
        <span className={`ml-auto ${small} ${withBot ? "text-sky-soft" : "text-faint"}`}>
          {people.length + (withBot ? 1 : 0)} in call
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 p-3">
        {people.map(([name, color], i) => (
          <div
            key={name}
            className={`relative flex min-h-0 items-center justify-center rounded-[14px] ${withBot ? "bg-[#221a26]" : "bg-coal-soft"}`}
          >
            <span
              className={`flex size-9.5 items-center justify-center rounded-full font-mono text-[12px] leading-[1.4] tracking-[-0.01em] @min-[640px]:size-12 ${withBot ? "opacity-70" : ""}`}
              style={{ background: color }}
            >
              {name}
            </span>
            {withBot && i === 0 && (
              <span className="absolute bottom-2.5 left-2.5 rounded-xl rounded-bl-sm bg-white/16 px-2.25 py-1.25 text-[11px] leading-[1.3] whitespace-nowrap @min-[640px]:px-3 @min-[640px]:py-1.75 @min-[640px]:text-[13px]">
                Who invited the bot?
              </span>
            )}
          </div>
        ))}
      </div>

      {withBot ? (
        <>
          <p
            className={`absolute inset-x-0 top-10.75 flex items-center gap-2 overflow-hidden bg-sky-soft px-4 py-1.75 whitespace-nowrap text-[#22100a] ${small}`}
          >
            <span className="size-1.75 shrink-0 rounded-full bg-[#22100a]" />A bot is recording this meeting
          </p>
          <div className="absolute bottom-5.5 left-[6%] flex items-center gap-2.5 rounded-2xl border-2 border-sky-soft bg-white py-2.5 pr-3.5 pl-2.5 text-ink shadow-[0_6px_16px_-8px_rgba(0,0,0,0.4)]">
            <span className="flex size-8.5 items-center justify-center rounded-[10px] bg-[#ffefe9]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <rect x="3" y="6" width="12" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M9 6V3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <circle cx="9" cy="2.6" r="1" fill="currentColor" />
                <circle cx="6.8" cy="10" r="1" fill="currentColor" />
                <circle cx="11.2" cy="10" r="1" fill="currentColor" />
              </svg>
            </span>
            <span>
              <span className="block text-[13px] leading-[1.3] font-semibold">Notetaker bot</span>
              <span className="block font-mono text-[10px] leading-[1.4] tracking-[-0.01em] text-muted">
                joined, recording
              </span>
            </span>
          </div>
        </>
      ) : (
        <p className="absolute right-5 bottom-4.5 flex max-w-[44%] items-center gap-2 rounded-full border border-sky bg-cyan/14 px-3 py-1.75 font-mono text-[10px] leading-[1.35] tracking-[-0.01em] text-[#d6fcec] @min-[640px]:right-[5%] @min-[640px]:bottom-6 @min-[640px]:text-[11px]">
          <span className="size-1.75 shrink-0 rounded-full bg-sky" />
          Only you can see RS
        </p>
      )}
    </div>
  );
}

function PointCard({ title, points, good = false }) {
  return (
    <div className={`rounded-3xl border border-line p-5 @min-[640px]:p-6.5 ${good ? "bg-white shadow-soft" : ""}`}>
      <p className="flex items-center gap-2 font-mono text-[12px] leading-[1.4] tracking-[-0.01em] text-muted">
        <span className={`size-2 rounded-full ${good ? "bg-sky" : "bg-sky-soft"}`} />
        {title}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {points.map((point, i) => (
          <li
            key={point}
            className={`flex gap-2.5 text-[16px] leading-[1.45] ${good ? "text-ink" : "text-body"} ${good && i === points.length - 1 ? "font-semibold" : ""}`}
          >
            <svg className="mt-px shrink-0" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {good ? (
                <path
                  d="M5.2 10.4l3 3 6.6-7"
                  stroke="#0a2540"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path d="M6 6l8 8M14 6l-8 8" stroke="#5c6b80" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A slider between "with a meeting bot" and "with RS". It sways by itself until you move it. */
export default function BotCompare() {
  const stageRef = useRef(null);
  const holding = useRef(false);
  const control = useRef({ position: 0.5, touched: false });

  function moveTo(position) {
    control.current.position = Math.min(0.96, Math.max(0.04, position));
    stageRef.current.style.setProperty("--split", `${control.current.position * 100}%`);
  }
  function follow(event) {
    const box = stageRef.current.getBoundingClientRect();
    control.current.touched = true;
    moveTo((event.clientX - box.left) / box.width);
  }

  useEffect(() => {
    let frame = 0;
    function sway(now) {
      const { position, touched } = control.current;
      if (!touched) moveTo(position + (0.5 + 0.27 * Math.sin((now / 1000) * 0.75) - position) * 0.05);
      frame = requestAnimationFrame(sway);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(sway);
    });
    observer.observe(stageRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="@container">
      <div
        ref={stageRef}
        className="relative h-80 cursor-ew-resize touch-pan-y overflow-hidden rounded-[28px] border border-line shadow-soft select-none @min-[640px]:h-100"
        style={{ "--split": "50%" }}
        onPointerDown={(event) => {
          holding.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          follow(event);
        }}
        onPointerMove={(event) => {
          if (holding.current || event.pointerType === "mouse") follow(event);
        }}
        onPointerUp={() => (holding.current = false)}
        onPointerLeave={() => {
          holding.current = false;
          control.current.touched = false;
        }}
      >
        <Call />
        <div className="absolute inset-0 [clip-path:inset(0_calc(100%_-_var(--split))_0_0)]">
          <Call withBot />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-(--split) -ml-px w-0.5 bg-white" aria-hidden="true">
          <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center gap-1 rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.35)]">
            <span className="h-3.5 w-0.5 rounded-xs bg-ink" />
            <span className="h-3.5 w-0.5 rounded-xs bg-ink" />
          </span>
        </div>
      </div>
      <div className="mt-3.5 grid gap-3.5 @min-[640px]:mt-5 @min-[640px]:grid-cols-2 @min-[640px]:gap-5">
        <PointCard title="With a meeting bot" points={botPoints} />
        <PointCard title="With RS" points={rsPoints} good />
      </div>
    </div>
  );
}
