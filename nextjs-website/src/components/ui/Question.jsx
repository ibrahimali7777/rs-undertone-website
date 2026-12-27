"use client";

import { useId, useState } from "react";

/** One question that opens and closes. */
export default function Question({ question, answer, startOpen = false }) {
  const [open, setOpen] = useState(startOpen);
  const id = useId();
  const bar = "absolute top-3.25 left-2 h-0.5 w-3 rounded-xs transition duration-400 ease-out-soft";
  return (
    <div
      className={`rounded-[20px] bg-white px-7 outline -outline-offset-1 transition duration-400 ease-out-soft ${open ? "shadow-soft outline-line-strong" : "outline-line"}`}
    >
      <h3>
        <button
          type="button"
          className="flex w-full items-center gap-4 py-5.5 text-left"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <span className="min-w-0 flex-1 type-h4">{question}</span>
          <span
            className={`relative size-7 shrink-0 rounded-full outline -outline-offset-1 transition duration-400 ease-out-soft ${open ? "bg-coal outline-coal" : "bg-panel outline-line"}`}
          >
            <span className={`${bar} ${open ? "bg-white" : "bg-ink"}`} />
            <span className={`${bar} ${open ? "bg-white" : "rotate-90 bg-ink"}`} />
          </span>
        </button>
      </h3>
      <div
        id={id}
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out-soft ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="pr-14 pb-6.5 type-body text-body">{answer}</p>
        </div>
      </div>
    </div>
  );
}
