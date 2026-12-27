"use client";

import { useEffect, useRef, useState } from "react";

const MINUTES_PER_MEETING = 12;
const WEEKS_PER_MONTH = 4.33;
const BARS = 44;

/** A number that glides to its new value. */
function useGlide(value) {
  const [shown, setShown] = useState(value);
  const current = useRef(value);
  useEffect(() => {
    let frame = requestAnimationFrame(function move() {
      const distance = value - current.current;
      if (Math.abs(distance) < 0.05) current.current = value;
      else {
        current.current += distance * 0.2;
        frame = requestAnimationFrame(move);
      }
      setShown(current.current);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return shown;
}

function Slider({ label, value, max, onChange }) {
  return (
    <label className="flex flex-col gap-2.5">
      <span className="flex items-center justify-between gap-3">
        <span className="text-[17px] font-medium tracking-[-0.01em]">{label}</span>
        <span className="min-w-11 rounded-full bg-mist px-2.5 py-1.5 text-center font-mono text-[13px] leading-[1.4] tracking-[-0.01em] text-blue">
          {value}
        </span>
      </span>
      <input
        type="range"
        className="range"
        min={1}
        max={max}
        value={value}
        aria-label={label}
        style={{ "--filled": `${((value - 1) / (max - 1)) * 100}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <span className="flex justify-between font-mono text-[11px] leading-[1.4] tracking-[-0.01em] text-muted">
        <span>1</span>
        <span>{max}</span>
      </span>
    </label>
  );
}

function Result({ value, text }) {
  return (
    <div className="rounded-[18px] border border-white/14 bg-white/7 p-3.5 @min-[760px]:p-4.5">
      <p className="text-[26px] leading-[1.1] font-medium tracking-[-0.03em] tabular-nums @min-[760px]:text-[32px]">
        {value}
      </p>
      <p className="mt-1 text-[14px] leading-[1.4] text-balance text-white/76">{text}</p>
    </div>
  );
}

/** Two sliders that work out how many hours a team saves. */
export default function TimeBack() {
  const [meetings, setMeetings] = useState(10);
  const [people, setPeople] = useState(8);
  const hours = (meetings * people * MINUTES_PER_MEETING) / 60;
  const shownWeek = useGlide(hours);
  const shownMonth = useGlide(hours * WEEKS_PER_MONTH);
  const filledBars = Math.min(1, Math.sqrt(hours / 300)) * BARS;

  return (
    <div className="@container">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-[760px]:grid-cols-2 @min-[760px]:gap-6">
        <div className="flex flex-col justify-between gap-7 rounded-[28px] border border-line bg-white p-5.5 @min-[760px]:p-9">
          <div className="flex flex-col gap-7">
            <Slider label="Meetings per person, each week" value={meetings} max={30} onChange={setMeetings} />
            <Slider label="People on the team" value={people} max={50} onChange={setPeople} />
          </div>
          <p className="text-[14px] leading-[1.5] text-pretty text-muted">
            Based on {MINUTES_PER_MEETING} minutes of notes and follow-up saved per meeting. Change the numbers to match
            your team.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-7 overflow-hidden rounded-[28px] bg-[radial-gradient(120%_90%_at_50%_118%,#2459c9_0%,#0a1f4d_50%,#030a1f_100%)] p-5.5 text-white @min-[760px]:min-h-90 @min-[760px]:p-9">
          <div>
            <p className="flex flex-wrap items-baseline gap-2.5 font-medium">
              <span className="text-[64px] leading-none tracking-[-0.04em] tabular-nums @min-[760px]:text-[88px]">
                {Math.round(shownWeek)}
              </span>
              <span className="text-[22px] tracking-[-0.02em] @min-[760px]:text-[28px]">hours</span>
            </p>
            <p className="mt-2 text-[17px] leading-[1.5] text-white/80">back for the team, every week.</p>
          </div>
          <div className="flex h-14 items-end gap-1" aria-hidden="true">
            {Array.from({ length: BARS }, (_, i) => (
              <span
                key={i}
                className="max-w-2.5 flex-1 rounded-sm"
                style={{
                  height: i < filledBars ? 14 + ((i * 37) % 5) * 6 + (i % 3) * 5 : 8,
                  background: i < filledBars ? "var(--color-cyan)" : "rgba(255, 255, 255, 0.16)",
                  transition: `height .45s var(--ease-out-soft) ${i * 8}ms, background-color .3s`,
                }}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Result value={Math.round(shownMonth)} text="hours back each month" />
            <Result value={Math.max(1, Math.round(shownMonth / 8))} text="working days each month" />
          </div>
        </div>
      </div>
    </div>
  );
}
