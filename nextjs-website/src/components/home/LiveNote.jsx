"use client";

import { useEffect, useRef, useState } from "react";
import Sparkle from "@/components/ui/Sparkle";
import { liveNotes, noteTargets } from "@/data/demos";
import { blues } from "@/lib/color";
import useTicker from "@/lib/useTicker";

const tints = ["#EEEAFF", "#E4F6FF", "#FFEFE9", "#E6FBF3"];
const small = "font-mono text-[12px] leading-[1.4] tracking-[-0.01em] text-muted";
const PAUSE = 16; // letters of silence between two people
const LETTERS_PER_TICK = 1.15;

const clock = (seconds) =>
  [seconds / 60, seconds % 60].map((part) => String(Math.floor(part)).padStart(2, "0")).join(":");

function Tick({ on }) {
  return (
    <svg className="mt-0.5 shrink-0 text-ink" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle
        className="transition-all duration-300"
        cx="9"
        cy="9"
        r="7.25"
        stroke="currentColor"
        strokeWidth="1.5"
        fill={on ? "currentColor" : "none"}
      />
      <path
        d="M5.8 9.2l2.1 2.1 4.3-4.6"
        stroke={on ? "#fff" : "currentColor"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Card that types a conversation and writes the summary next to it, then moves on to the next conversation. */
export default function LiveNote() {
  const ref = useRef(null);
  const ticks = useTicker(ref, 34);
  const [active, setActive] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [marked, setMarked] = useState(-1); // the line that belongs to the summary point under the mouse

  const { title, lines, summary } = liveNotes[active];
  const letters = (ticks - startedAt) * LETTERS_PER_TICK;
  const people = [...new Set(lines.map(([name]) => name))];

  // When does each person start talking?
  let end = 8;
  const starts = lines.map(([, text]) => {
    const start = end;
    end += text.length + PAUSE;
    return start;
  });
  const finished = letters > end + noteTargets.length * 9 + 120;

  function open(index) {
    setActive(index);
    setStartedAt(ticks);
    setMarked(-1);
  }
  useEffect(() => {
    if (finished) open((active + 1) % liveNotes.length);
  });

  function followMouse(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }

  return (
    <div
      ref={ref}
      className="@container rounded-[28px] bg-line bg-[radial-gradient(340px_circle_at_var(--mx,50%)_var(--my,0px),#2459c9,#7db8ff_35%,#5ad1ff_60%,transparent_78%)] p-px shadow-soft"
      onPointerMove={followMouse}
    >
      <div className="overflow-hidden rounded-[27px] bg-white">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3.5 @max-[678px]:px-4">
          <span className="size-2 animate-pulse-dot rounded-full bg-coral" />
          <span className="text-[15px] font-semibold tracking-[-0.01em]">{title}</span>
          <span className={small}>{clock(1458 + letters / 30)}</span>
          <span className="flex h-4.5 items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className="w-[2.5px] rounded-xs [--low:0.3]"
                style={{
                  height: 6 + ((i * 7) % 11),
                  background: blues[i % blues.length],
                  animation: `bars ${0.7 + (i % 4) * 0.18}s ease-in-out ${i * 0.07}s infinite`,
                }}
              />
            ))}
          </span>
          <span className="flex-1 @max-[678px]:min-w-full" />
          <div className="flex gap-0.5 rounded-full bg-panel p-0.75" role="tablist" aria-label="Example meetings">
            {liveNotes.map(({ name }, i) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`rounded-full px-3.5 py-1.75 text-[13px] font-medium transition-colors duration-250 ${i === active ? "bg-ink text-white" : "text-body hover:text-ink"}`}
                onClick={() => open(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <span className="rounded-full bg-ink px-3 py-1.5 font-mono text-[12px] leading-[1.4] tracking-[-0.01em] text-white @max-[678px]:hidden">
            No bot joined
          </span>
        </div>

        <div className="grid @min-[678px]:grid-cols-2">
          <div className="p-6 @max-[678px]:p-4.5">
            <p className={small}>Transcript</p>
            <div className="mt-4 flex flex-col gap-3.5">
              {lines.map(([name, text], i) => {
                const started = letters >= starts[i];
                const typed = Math.max(0, Math.min(text.length, Math.floor(letters - starts[i])));
                return (
                  <div
                    key={`${active}-${i}`}
                    className={`-mx-2 -my-1.5 flex gap-3 rounded-xl px-2 py-1.5 [transition:opacity_.35s,transform_.35s,background-color_.25s] ${started ? "" : "translate-y-2 opacity-0"}`}
                    style={{ backgroundColor: marked === i ? tints[0] : undefined }}
                  >
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px]"
                      style={{ background: tints[people.indexOf(name) % tints.length] }}
                      aria-hidden="true"
                    >
                      {name.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[14px] font-semibold">{name}</span>
                        <span className="font-mono text-[11px] leading-[1.4] tracking-[-0.01em] text-muted">
                          {clock(42 + i * 11)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[15px] leading-[1.5] text-body">
                        {text.slice(0, typed)}
                        {started && typed < text.length && (
                          <span className="-mr-0.5 inline-block h-[1em] w-0.5 animate-caret bg-blue align-[-0.12em]" />
                        )}
                        <span className="opacity-0">{text.slice(typed)}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-line bg-[linear-gradient(#eef2f766,#ffffff)] p-6 @max-[678px]:border-t @max-[678px]:p-4.5 @min-[678px]:border-l">
            <p className={`flex items-center gap-2 ${small}`}>
              <Sparkle />
              Summary, written as you talk
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {summary.map((point, i) => {
                const done = letters >= starts[i] + lines[i][1].length + 4;
                return (
                  <div
                    key={`${active}-${i}`}
                    className={`flex cursor-default gap-2.5 text-[15px] leading-[1.45] font-medium [transition:opacity_.4s,transform_.4s] ${done ? "" : "translate-y-2 opacity-0"}`}
                    onMouseEnter={() => setMarked(i)}
                    onMouseLeave={() => setMarked(-1)}
                  >
                    <Tick on={done} />
                    <span>{point}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <span className={small}>Sent to</span>
              {noteTargets.map((target, i) => {
                const sent = letters >= end + 6 + i * 9;
                return (
                  <span
                    key={target}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.25 font-mono text-[12px] leading-[1.4] tracking-[-0.01em] transition-all duration-400 ${sent ? "" : "opacity-45"}`}
                    style={{ background: sent ? tints[i] : "var(--color-panel)" }}
                  >
                    <span
                      className="size-1.5 rounded-full transition-colors duration-400"
                      style={{ background: sent ? blues[i] : "var(--color-muted)" }}
                    />
                    {target}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
