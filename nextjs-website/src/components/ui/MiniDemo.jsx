"use client";

import { useEffect, useRef, useState } from "react";
import { askedQuestions, callPeople, noteTemplates } from "@/data/demos";
import { blues } from "@/lib/color";
import useTicker from "@/lib/useTicker";
import Sparkle from "./Sparkle";

const tints = ["#EEEAFF", "#E4F6FF", "#FFEFE9", "#E6FBF3"];
const box = "flex size-full min-h-55 flex-col gap-2.5 overflow-hidden rounded-[20px] p-3.5 text-left";
const small = "font-mono text-[11px] leading-[1.4] tracking-[-0.01em]";

/** Four people in a call: one after the other talks. */
function CallDemo() {
  const ref = useRef(null);
  const ticks = useTicker(ref, 90);
  const [hovered, setHovered] = useState(-1);
  const talking = hovered >= 0 ? hovered : Math.floor(ticks / 20) % callPeople.length;

  return (
    <div ref={ref} className={`${box} bg-panel`}>
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full bg-ink px-2.75 py-1.25 text-white ${small}`}>
          {callPeople.length} people, 0 bots
        </span>
        <span className={`inline-flex items-center gap-1.5 text-muted ${small}`}>
          <span className="size-1.5 animate-pulse-dot rounded-full bg-coral" />
          On your device
        </span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2">
        {callPeople.map((person, i) => (
          <div
            key={person}
            className="flex min-h-18 flex-col items-center justify-center gap-2 rounded-[14px] border border-line bg-white transition-shadow duration-350"
            style={{ boxShadow: `0 0 0 ${i === talking ? 2 : 0}px ${i === talking ? blues[i] : "transparent"}` }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(-1)}
          >
            <span
              className={`flex size-8.5 items-center justify-center rounded-full ${small}`}
              style={{ background: tints[i] }}
            >
              {person}
            </span>
            <span className="flex h-3.5 items-center gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className="w-0.75 rounded-xs [transition:height_.12s_linear,background-color_.3s]"
                  style={{
                    height: i === talking ? 4 + 10 * Math.abs(Math.sin(ticks * 0.9 + bar * 1.3)) : 3,
                    backgroundColor: i === talking ? blues[i] : "var(--color-line)",
                  }}
                />
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Note templates that take turns. A click keeps one open. */
function NotesDemo() {
  const ref = useRef(null);
  const ticks = useTicker(ref, 90);
  const [chosen, setChosen] = useState(-1);
  const active = chosen >= 0 ? chosen : Math.floor(ticks / 38) % noteTemplates.length;

  return (
    <div ref={ref} className={`${box} bg-panel`}>
      <div className="flex flex-wrap gap-1">
        {noteTemplates.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            className={`rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors duration-250 ${i === active ? "bg-ink text-white" : "text-body"}`}
            onClick={() => setChosen(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 rounded-[14px] border border-line bg-white p-4">
        {noteTemplates[active].fields.map(([field, value], i) => (
          <div key={`${active}-${i}`} style={{ animation: `rise .45s ${i * 0.1}s both`, "--rise": "8px" }}>
            <p className={`text-muted ${small}`}>{field}</p>
            <p className="mt-0.5 text-[14px] leading-[1.4] font-medium">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Types a question and lets the answer appear word by word. A click asks the next one. */
function AskDemo() {
  const ref = useRef(null);
  const ticks = useTicker(ref, 90);
  const [active, setActive] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const { question, answer, source } = askedQuestions[active];

  const time = ticks - startedAt;
  const typed = Math.min(question.length, Math.floor(time * 1.6));
  const words = answer.split(" ");
  const answerStart = Math.ceil(question.length / 1.6) + 8;
  const shown = Math.max(0, Math.min(words.length, time - answerStart));
  const finished = time > answerStart + words.length + 34;

  function next() {
    setActive((active + 1) % askedQuestions.length);
    setStartedAt(ticks);
  }
  useEffect(() => {
    if (finished) next();
  });

  return (
    <div ref={ref} className={`${box} cursor-pointer bg-coal text-white`} onClick={next}>
      <p className="rounded-xl bg-coal-soft px-3.5 py-2.75 text-[14px] leading-[1.4]">
        {question.slice(0, typed)}
        {typed < question.length && (
          <span className="inline-block h-[1em] w-0.5 animate-caret bg-blue align-[-0.12em]" />
        )}
      </p>
      <div className="flex flex-1 flex-col gap-2 rounded-xl bg-coal-soft p-3.5">
        <p
          className={`flex items-center gap-1.5 text-faint transition-opacity duration-400 ${small} ${shown ? "" : "opacity-35"}`}
        >
          <Sparkle size={12} width={1.3} />
          {source}
        </p>
        <p className="flex-1 text-[14px] leading-[1.55]">
          {words.map((word, i) => (
            <span key={`${active}-${i}`} className={`transition-opacity duration-350 ${i < shown ? "" : "opacity-0"}`}>
              {word}{" "}
            </span>
          ))}
        </p>
        <div className="flex h-5 items-end gap-0.75" aria-hidden="true">
          {Array.from({ length: 26 }, (_, i) => {
            const speaking = shown > 0 && shown < words.length;
            return (
              <span
                key={i}
                className="max-w-1.25 flex-1 rounded-xs [transition:height_.12s_linear]"
                style={{
                  height: 3 + 15 * Math.abs(Math.sin(ticks * 0.45 + i * 0.55)) * (speaking ? 1 : 0.2),
                  background: blues[i % blues.length],
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

const demos = { call: CallDemo, notes: NotesDemo, ask: AskDemo };

/** Small moving example of a feature: "call", "notes" or "ask". */
export default function MiniDemo({ mode }) {
  const Demo = demos[mode];
  return <Demo />;
}
