"use client";

import { useEffect, useState } from "react";
import ProgressBar from "@/components/ui/ProgressBar";
import { encryptedNote, encryptionSteps } from "@/data/security";

const small = "font-mono text-[11px] leading-[1.4]";

/** Turns a text into letters that only look encrypted. `round` changes them. */
function scramble(text, round) {
  return [...text]
    .map((letter, i) =>
      letter === " " ? " " : "0123456789abcdef"[(letter.charCodeAt(0) * 7 + i * 13 + round * 31) % 16],
    )
    .join("");
}

function ViewButton({ active, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-full px-3.5 py-1.75 text-[14px] font-medium whitespace-nowrap transition-colors duration-250 ${active ? "bg-white text-ink" : "text-white/80"}`}
      {...props}
    />
  );
}

/** Follows one recording through four steps. The switch shows what you see and what everyone else sees. */
export default function EncryptionFlow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [asOther, setAsOther] = useState(false);
  const [round, setRound] = useState(1);
  const step = encryptionSteps[active];
  const locked = asOther || step.locked;
  const last = encryptionSteps.length - 1;

  // The letters flicker for half a second after every change
  useEffect(() => {
    let count = 0;
    const timer = setInterval(() => {
      setRound((value) => value + 1);
      if (++count > 8) clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, [active, asOther]);

  return (
    <div className="@container" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-[760px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @min-[760px]:gap-6">
        <div
          role="tablist"
          aria-label="The way of a recording"
          className="flex scrollbar-none gap-2 @max-[760px]:-mx-1 @max-[760px]:overflow-x-auto @max-[760px]:px-1 @max-[760px]:pb-1 @min-[760px]:flex-col"
        >
          {encryptionSteps.map(({ title, short, text }, i) => {
            const selected = i === active;
            return (
              <button
                key={title}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`relative shrink-0 overflow-hidden rounded-full border px-4 py-2.5 text-left transition-colors duration-300 @min-[760px]:rounded-[20px] @min-[760px]:px-5 @min-[760px]:py-4.5 ${selected ? "border-line bg-white text-ink" : "border-transparent text-body"}`}
                onClick={() => setActive(i)}
              >
                <span className="flex items-center gap-3 @max-[760px]:whitespace-nowrap">
                  <span className={`${small} tracking-[-0.01em] ${selected ? "text-blue" : "text-muted"}`}>
                    0{i + 1}
                  </span>
                  <span className="text-[15px] leading-[1.3] font-medium tracking-[-0.01em] @min-[760px]:text-[18px]">
                    <span className="@min-[760px]:hidden">{short}</span>
                    <span className="@max-[760px]:hidden">{title}</span>
                  </span>
                </span>
                <span
                  className={`grid transition-[grid-template-rows] duration-450 ease-out-soft @max-[760px]:hidden ${selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <span className="overflow-hidden">
                    <span className="block pt-2 pb-0.5 pl-7.25 text-[16px] leading-[1.5] text-pretty text-body">
                      {text}
                    </span>
                  </span>
                </span>
                {selected && (
                  <ProgressBar
                    paused={paused}
                    onDone={() => setActive((active + 1) % encryptionSteps.length)}
                    className="h-0.5 bg-[linear-gradient(90deg,#2459c9,#5ad1ff)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* On phones the text of the step stands below the tabs */}
        <div key={active} className="@min-[760px]:hidden" style={{ animation: "rise .4s both", "--rise": "8px" }}>
          <h3 className="text-[20px] leading-[1.25] font-medium tracking-[-0.02em]">{step.title}</h3>
          <p className="mt-2 text-[16px] leading-[1.5] text-pretty text-body">{step.text}</p>
        </div>

        <div className="flex flex-col justify-between gap-5 overflow-hidden rounded-[28px] bg-[radial-gradient(120%_90%_at_50%_118%,#2459c9_0%,#0a1f4d_50%,#030a1f_100%)] p-5 text-white @min-[760px]:gap-6.5 @min-[760px]:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={`${small} tracking-[0.08em] text-white/70 uppercase`}>Viewing as</span>
            <span className="flex rounded-full border border-white/14 bg-white/10 p-1">
              <ViewButton active={!asOther} onClick={() => setAsOther(false)}>
                You
              </ViewButton>
              <ViewButton active={asOther} onClick={() => setAsOther(true)}>
                Anyone else
              </ViewButton>
            </span>
          </div>

          <div className="px-1.25">
            <div className="relative h-3" aria-hidden="true">
              <span className="absolute inset-x-0 top-1.25 h-0.5 rounded-xs bg-white/16" />
              <span
                className="absolute top-1.25 left-0 h-0.5 rounded-xs bg-cyan transition-[width] duration-600 ease-out-soft"
                style={{ width: `${(active / last) * 100}%` }}
              />
              {encryptionSteps.map(({ short }, i) => (
                <span
                  key={short}
                  className={`absolute top-px -ml-1.25 size-2.5 rounded-full transition-colors duration-400 ${i <= active ? "bg-cyan" : "bg-[#2b3f73]"} ${i === active ? "animate-[ring_1.6s_ease-out_infinite]" : ""}`}
                  style={{ left: `${(i / last) * 100}%` }}
                />
              ))}
            </div>
            <div className="-mx-1.25 mt-2.5 flex justify-between">
              {encryptionSteps.map(({ short }, i) => (
                <button
                  key={short}
                  type="button"
                  className={`${small} tracking-[-0.01em] transition-colors duration-300 ${i === active ? "text-white" : "text-white/60"}`}
                  onClick={() => setActive(i)}
                >
                  {short}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-[18px] border border-white/14 bg-white/7 p-4 @min-[760px]:p-5">
            <div className="flex items-center justify-between gap-2.5">
              <span className="font-mono text-[12px] leading-[1.4] tracking-[-0.01em] text-white/72">
                {asOther ? "Without your key" : step.where}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.25 text-[12px] font-medium whitespace-nowrap transition-colors duration-300 ${locked ? "bg-white/14 text-white" : "bg-cyan text-ink"}`}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d={
                      locked
                        ? "M3.6 5.4V4a2.4 2.4 0 014.8 0v1.4M3 5.4h6c.4 0 .8.3.8.8v3.3c0 .4-.4.8-.8.8H3a.8.8 0 01-.8-.8V6.2c0-.5.4-.8.8-.8z"
                        : "M2.4 6.3l2.3 2.3 4.9-5.1"
                    }
                  />
                </svg>
                {locked ? "Encrypted" : "Readable"}
              </span>
            </div>
            {encryptedNote.map(([field, value], i) => (
              <div key={field} className="flex flex-col gap-0.75 border-t border-white/10 pt-3">
                <span className={`${small} tracking-[-0.01em] text-white/60`}>{field}</span>
                <span
                  className={`h-6 overflow-hidden leading-6 font-medium whitespace-nowrap ${locked ? "font-mono text-[14px] tracking-[0.04em] text-frost/78" : "text-[16px] tracking-[-0.005em]"}`}
                >
                  {locked ? scramble(value, round + i) : value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex min-h-7.5 flex-wrap gap-2">
            {step.facts.map((fact, i) => (
              <span
                key={fact}
                className={`${small} rounded-full border border-white/20 px-2.5 py-1.5 tracking-[-0.01em] text-white/88`}
                style={{ animation: `rise .45s ${i * 0.08}s both`, "--rise": "8px" }}
              >
                {fact}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
