"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import Icon from "@/components/ui/Icon";
import { includedInAll, plans } from "@/data/pricing";

function PeriodButton({ active, className = "px-4.5", ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`flex items-center gap-2 rounded-full py-2.5 type-button whitespace-nowrap transition-colors duration-350 ease-out-soft ${className} ${active ? "bg-ink text-white" : "text-body"}`}
      {...props}
    />
  );
}

/** The three plans with a switch between monthly and yearly prices. */
export default function Plans() {
  const [yearly, setYearly] = useState(false);
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex gap-1 rounded-full bg-white p-1 shadow-[0_1px_2px_rgba(10,37,64,0.06)] frame">
        <PeriodButton active={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </PeriodButton>
        <PeriodButton active={yearly} className="pr-3 pl-4.5" onClick={() => setYearly(true)}>
          Yearly
          <span className="rounded-full bg-mist px-2 py-0.75 type-mono text-blue outline -outline-offset-1 outline-ice">
            Save 20%
          </span>
        </PeriodButton>
      </div>

      <div className="w-full overflow-clip rounded-3xl bg-white shadow-[0_1px_2px_rgba(10,37,64,0.04),0_24px_48px_-32px_rgba(36,89,201,0.35)] frame">
        <div className="grid auto-rows-fr lg:grid-cols-3">
          {plans.map(({ name, popular, text, monthly, yearly: perYear, button, points }, i) => {
            const { price, note } = yearly ? perYear : monthly;
            const soft = popular ? "opacity-75" : "text-body";
            return (
              <div
                key={name}
                className={`flex flex-col gap-6 px-6 pt-7 pb-8 md:flex-row md:gap-10 md:px-8 md:py-9 lg:flex-col lg:gap-7 lg:pb-10 ${i ? "edge-t lg:edge-l" : ""} ${popular ? "bg-[linear-gradient(#030a1f,#0a1f4d)] text-white edge-color-line-dark" : ""}`}
              >
                <div className="flex flex-col gap-6 md:min-w-0 md:flex-1 lg:flex-none">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <h2 className="type-h3">{name}</h2>
                      {popular && (
                        <span className="rounded-full bg-[linear-gradient(90deg,#2459c9,#7db8ff)] px-2.5 py-1 type-mono">
                          Most popular
                        </span>
                      )}
                    </div>
                    <p className={`type-body text-balance ${soft}`}>{text}</p>
                  </div>
                  <div className="flex items-end gap-2.5 whitespace-nowrap">
                    <p className="type-stat">{price}</p>
                    <p className={`type-small ${soft}`}>{note}</p>
                  </div>
                  <Button href={button.href}>{button.text}</Button>
                </div>
                <div className={`h-px md:hidden lg:block ${popular ? "bg-line-dark" : "bg-line"}`} />
                <div className="md:min-w-0 md:flex-1 lg:flex-none">
                  <CheckList items={points} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-3.5 bg-page px-6 pt-5 pb-5.5 edge-t md:px-8 md:py-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="type-mono text-muted">Every plan includes</p>
          <ul className="flex flex-col gap-2.5 md:flex-row md:flex-wrap md:gap-x-6 lg:gap-x-7">
            {includedInAll.map(({ icon, text }) => (
              <li key={text} className="flex items-center gap-2 type-small whitespace-nowrap">
                <Icon name={icon} size={16} className="text-blue" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
