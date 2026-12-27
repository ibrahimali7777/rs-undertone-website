import { sameCall } from "@/data/compare";

/** The same call told twice, minute by minute. A table on large screens, a list on phones. */
export default function SameCall() {
  const row = "md:grid md:grid-cols-[150px_1fr_1fr]";
  const cell = "px-5 md:px-7 md:py-6";
  return (
    <div className="overflow-clip rounded-3xl bg-white frame">
      <div className={`hidden ${row}`}>
        <p className={`bg-page type-mono text-muted ${cell}`}>Minute</p>
        <p className={`flex items-center gap-2.5 bg-page type-strong edge-l ${cell}`}>
          <span className="size-2 rounded-full bg-coral" />
          With a meeting bot
        </p>
        <p className={`flex items-center gap-2.5 bg-mist type-strong edge-l ${cell}`}>
          <span className="size-2 rounded-full bg-blue" />
          With RS
        </p>
      </div>
      {sameCall.map(({ minute, bot, rs }, i) => (
        <div key={minute} className={row}>
          <p className={`pt-5 pb-1 type-mono text-muted ${i ? "edge-t" : "md:edge-t"} ${cell}`}>{minute}</p>
          <div className={`flex flex-col gap-2 pt-3 pb-5 md:edge-t md:edge-l ${cell}`}>
            <p className="type-mono text-muted md:hidden">With a meeting bot</p>
            <p className="type-body text-balance text-body">{bot}</p>
          </div>
          <div className={`flex flex-col gap-2 bg-mist py-5 md:edge-t md:edge-l ${cell}`}>
            <p className="type-mono text-blue md:hidden">With RS</p>
            <p className="type-body text-balance">{rs}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
