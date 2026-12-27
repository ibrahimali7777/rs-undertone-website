"use client";

import { useState } from "react";
import ProgressBar from "@/components/ui/ProgressBar";
import { roles } from "@/data/home";
import { blues, withAlpha } from "@/lib/color";

const small = "font-mono text-[12px] leading-[1.4] tracking-[-0.01em] text-muted";

/** Tabs with one card per team. They move on by themselves every five seconds, unless the mouse is on them. */
export default function RoleTabs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const role = roles[active];

  return (
    <div className="@container" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-[760px]:grid-cols-[minmax(220px,280px)_minmax(0,1fr)] @min-[760px]:gap-6">
        <div
          role="tablist"
          aria-label="Teams"
          className="flex scrollbar-none @max-[760px]:-mx-1 @max-[760px]:gap-2 @max-[760px]:overflow-x-auto @max-[760px]:px-1 @max-[760px]:pb-1 @min-[760px]:flex-col @min-[760px]:gap-1.5"
        >
          {roles.map(({ name }, i) => {
            const selected = i === active;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`relative flex shrink-0 items-center justify-between gap-3 overflow-hidden rounded-full border px-4.5 py-2.5 text-left text-[16px] font-medium whitespace-nowrap transition-[background-color,color,box-shadow,border-color] duration-300 @min-[760px]:rounded-[18px] @min-[760px]:px-5 @min-[760px]:py-4 ${selected ? "border-line bg-white text-ink shadow-[0_1px_2px_rgba(10,37,64,0.06)]" : "border-transparent text-body"}`}
                onClick={() => setActive(i)}
              >
                {name}
                <span className="font-mono text-[11px] leading-[1.4] tracking-[-0.01em] text-muted @max-[760px]:hidden">
                  0{i + 1}
                </span>
                {selected && (
                  <ProgressBar
                    paused={paused}
                    onDone={() => setActive((active + 1) % roles.length)}
                    className="h-0.5 bg-[linear-gradient(90deg,#2459c9,#7db8ff,#5ad1ff,#4f86f7,#9cc8ff,#0a1f4d)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5.5 rounded-[28px] border border-line bg-white p-5.5 shadow-soft @min-[760px]:min-h-82.5 @min-[760px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] @min-[760px]:gap-9 @min-[760px]:p-9">
          <div key={`text-${active}`} className="animate-rise">
            <p className={small}>Notes for {role.name.toLowerCase()}</p>
            <h3 className="mt-2.5 text-[24px] leading-[1.18] font-medium tracking-[-0.025em] @min-[760px]:text-[30px]">
              {role.title}
            </h3>
            <ul className="mt-5.5 flex flex-col gap-3">
              {role.points.map((point, i) => (
                <li key={point} className="flex gap-2.5 text-[16px] leading-[1.45] text-body">
                  <svg
                    className="mt-px shrink-0"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="10" cy="10" r="9" fill={withAlpha(blues[(active + i) % blues.length], 0.22)} />
                    <path
                      d="M6.4 10.3l2.3 2.3 4.9-5.2"
                      stroke="#0a2540"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div
            key={`note-${active}`}
            className="rounded-[20px] bg-panel p-4"
            style={{ animation: "rise .6s .06s var(--ease-out-soft) both" }}
          >
            <div className="flex items-center justify-between">
              <p className={small}>Note template</p>
              <span className="flex gap-1" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-1.5 rounded-full"
                    style={{ background: blues[(active + i) % blues.length] }}
                  />
                ))}
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-3 rounded-[14px] border border-line bg-white p-4">
              {role.note.map(([field, value], i) => (
                <div key={field} style={{ animation: `rise .45s ${0.12 + i * 0.09}s both` }}>
                  <p className="font-mono text-[11px] leading-[1.4] tracking-[-0.01em] text-muted">{field}</p>
                  <p className="mt-0.5 text-[15px] leading-[1.4] font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
