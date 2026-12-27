import Icon from "@/components/ui/Icon";
import { comparison, contenders, totals } from "@/data/compare";

const cell = "flex items-center justify-center py-3.5 pr-2.5 pl-3 md:p-4 lg:px-6";

/** Look of the three columns. Phones hide the last one: there is no room for it. */
const columns = [
  { cell: "edge-l edge-color-white/10 md:bg-deep", head: "bg-deep text-white", note: "text-frost", mark: "bg-cyan" },
  { cell: "edge-l", head: "bg-page", note: "text-muted", mark: "bg-sky" },
  { cell: "edge-l max-md:hidden", head: "bg-page", note: "text-muted", mark: "bg-sky" },
];

function Mark({ value, color }) {
  if (typeof value === "string") return <span className="type-small whitespace-nowrap text-body">{value}</span>;
  return (
    <span className={`flex size-6 items-center justify-center rounded-full ${value ? color : "bg-panel"}`}>
      <Icon name={value ? "check" : "minus"} size={13} />
      <span className="sr-only">{value ? "Yes" : "No"}</span>
    </span>
  );
}

/** RS, meeting bots and notes by hand, side by side. */
export default function ComparisonTable() {
  const topicWidth = "flex-[1.4] md:flex-[1.6]";
  return (
    <div className="overflow-clip rounded-3xl bg-white frame">
      <div className="flex">
        <p className={`${topicWidth} justify-start bg-page type-mono text-muted lg:py-6.5 ${cell}`}>
          What matters in a call
        </p>
        {contenders.map(({ name, text }, i) => (
          <div
            key={name}
            className={`flex-1 flex-col gap-1 text-center lg:py-6.5 ${cell} ${columns[i].cell} ${columns[i].head}`}
          >
            <p className="type-strong">{name}</p>
            <p className={`type-mono text-balance max-md:hidden ${columns[i].note}`}>{text}</p>
          </div>
        ))}
      </div>
      {comparison.map(([topic, ...values]) => (
        <div key={topic} className="flex">
          <p className={`${topicWidth} justify-start type-body text-balance edge-t lg:py-4.5 ${cell}`}>{topic}</p>
          {values.map((value, i) => (
            <div key={i} className={`flex-1 edge-t lg:py-4.5 ${cell} ${columns[i].cell}`}>
              <Mark value={value} color={columns[i].mark} />
            </div>
          ))}
        </div>
      ))}
      <div className="flex">
        <p className={`${topicWidth} justify-start bg-page type-strong edge-t lg:py-5.5 ${cell}`}>Total</p>
        {totals.map((total, i) => (
          <p key={i} className={`flex-1 type-h3 edge-t lg:py-5.5 ${cell} ${columns[i].cell} ${columns[i].head}`}>
            {total}
          </p>
        ))}
      </div>
    </div>
  );
}
