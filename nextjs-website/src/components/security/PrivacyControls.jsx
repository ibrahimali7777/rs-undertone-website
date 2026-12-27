"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { retentionChoices } from "@/data/security";

const easeOut = [0.16, 1, 0.3, 1];
const settingTitle = "text-[18px] leading-[1.35] font-semibold";
const settingText = "mt-1 text-[15px] leading-[1.55] text-body";
const setting = "flex flex-1 bg-white px-5.5 py-5.5 @min-[760px]:px-8 @min-[760px]:py-7";

/** On/off switch. A locked switch shakes when you press it. */
function Switch({ on, locked = false, onChange, label }) {
  const [shakes, setShakes] = useState(0);
  return (
    <motion.button
      key={shakes}
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={on}
      aria-disabled={locked}
      className={`flex h-7 w-11.5 shrink-0 rounded-full p-0.75 ${on ? "bg-blue" : "bg-[#d5deea]"}`}
      animate={{ x: shakes ? [0, -5, 5, -4, 4, 0] : 0 }}
      transition={{ duration: 0.4 }}
      onClick={() => (locked ? setShakes(shakes + 1) : onChange(!on))}
    >
      <motion.span
        className="flex size-5.5 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_rgba(10,37,64,0.18)]"
        initial={false}
        animate={{ x: on ? 18 : 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 34 }}
      >
        {locked && (
          <svg
            className="text-muted"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        )}
      </motion.span>
    </motion.button>
  );
}

/** Three settings on the left. The list on the right shows what they do to a recording. */
export default function PrivacyControls() {
  const [retention, setRetention] = useState(0);
  const [reminder, setReminder] = useState(true);
  const [triedTraining, setTriedTraining] = useState(false);

  const life = [
    reminder && { title: "Everyone is told the call is recorded", text: "One tap, before you start" },
    { title: "Recorded on your own device", text: "No bot or guest joins the call" },
    { title: "Encrypted with 256-bit keys", text: "In transit and at rest" },
    { title: retentionChoices[retention].result, text: "You can change this any time" },
    { title: "Deleted means deleted", text: "Gone from our systems within 30 days" },
  ].filter(Boolean);

  return (
    <div className="@container">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line @min-[760px]:grid-cols-2">
        <div className="flex flex-col gap-px">
          <div className={`${setting} flex-col justify-between gap-4`}>
            <div>
              <h3 className={settingTitle}>Keep recordings for</h3>
              <p className={settingText}>Pick how long a recording stays before it is removed.</p>
            </div>
            <div
              className="flex gap-1 rounded-[14px] border border-line bg-page p-1"
              role="radiogroup"
              aria-label="Keep recordings for"
            >
              {retentionChoices.map(({ name }, i) => {
                const selected = i === retention;
                return (
                  <button
                    key={name}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`relative flex-1 rounded-[10px] px-2 py-2.5 text-[15px] font-medium ${selected ? "text-white" : "text-body"}`}
                    onClick={() => setRetention(i)}
                  >
                    <span
                      className={`absolute inset-0 rounded-[10px] bg-ink transition duration-220 ease-out-soft ${selected ? "" : "scale-92 opacity-0"}`}
                    />
                    <span className="relative">{name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`${setting} items-center justify-between gap-5`}>
            <div>
              <h3 className={settingTitle}>Consent reminder</h3>
              <p className={settingText}>Tell people the call is being recorded with one tap.</p>
            </div>
            <Switch label="Consent reminder" on={reminder} onChange={setReminder} />
          </div>

          <div className={`${setting} items-center justify-between gap-5`} onClick={() => setTriedTraining(true)}>
            <div>
              <h3 className={settingTitle}>Use my meetings to train AI</h3>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={String(triedTraining)}
                  className={`${settingText} ${triedTraining ? "text-blue" : ""}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  {triedTraining ? "This switch has no on position." : "Always off, on every plan."}
                </motion.p>
              </AnimatePresence>
            </div>
            <Switch label="Use my meetings to train AI" on={false} locked />
          </div>
        </div>

        <div className="flex flex-col gap-7 bg-[linear-gradient(180deg,#030a1f_0%,#0a1f4d_70%,#2459c9_150%)] px-5.5 pt-7 pb-8 @min-[760px]:min-h-105 @min-[760px]:px-10 @min-[760px]:pt-9 @min-[760px]:pb-10">
          <div className="flex items-center justify-between font-mono text-[12px]">
            <span className="tracking-[0.06em] text-night-text uppercase">The life of one recording</span>
            <span className="flex items-center gap-2 text-cyan">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-cyan" />
              Live
            </span>
          </div>
          <ol className="flex flex-col">
            <AnimatePresence initial={false}>
              {life.map(({ title, text }, i) => {
                const last = i === life.length - 1;
                return (
                  <motion.li
                    key={title}
                    layout
                    className="overflow-hidden"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: easeOut }}
                  >
                    <div className={`flex gap-4 ${last ? "" : "pb-5.5"}`}>
                      <span className="relative flex w-5 shrink-0 justify-center" aria-hidden="true">
                        {!last && <span className="absolute top-4 -bottom-7 w-px bg-white/16" />}
                        <span
                          className={`relative mt-1.75 size-2.25 rounded-full ${last ? "bg-sky" : "bg-cyan"}`}
                          style={{ animation: `ring-soft 2.4s ${i * 0.45}s ease-in-out infinite` }}
                        />
                      </span>
                      <div>
                        <p className="text-[17px] leading-[1.4] font-medium text-white">{title}</p>
                        <p className="mt-0.5 text-[14px] leading-[1.5] text-night-text">{text}</p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </div>
  );
}
