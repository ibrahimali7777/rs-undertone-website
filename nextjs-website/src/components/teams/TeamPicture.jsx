const line = {
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  fill: "none",
};

/** Loop for one part of a picture. It runs faster while the mouse is on the card (--speed). */
function loop(name, delay = 0, origin = "center") {
  return {
    transformBox: "fill-box",
    transformOrigin: origin,
    animation: `team-${name} var(--speed) ease-in-out calc(var(--speed) * ${delay}) infinite`,
  };
}

const pictures = {
  sales: (
    <g fill="currentColor">
      <rect x="5" y="14" width="4.5" height="9" rx="1.5" opacity=".45" style={loop("grow", 0, "bottom")} />
      <rect x="11.75" y="9.5" width="4.5" height="13.5" rx="1.5" opacity=".7" style={loop("grow", 0.15, "bottom")} />
      <rect x="18.5" y="5" width="4.5" height="18" rx="1.5" style={loop("grow", 0.3, "bottom")} />
    </g>
  ),
  recruiting: (
    <>
      <circle cx="11" cy="9.5" r="4" {...line} />
      <path d="M4 23c0-4 3.1-6.3 7-6.3s7 2.3 7 6.3" {...line} />
      <g style={loop("pop")}>
        <circle cx="21" cy="8" r="4.6" fill="currentColor" />
        <path d="M18.9 8.1l1.5 1.5 2.8-3" {...line} stroke="#fff" strokeWidth="1.5" />
      </g>
    </>
  ),
  founders: (
    <>
      <circle cx="14" cy="14" r="11" {...line} style={loop("ring")} />
      <circle cx="14" cy="14" r="7" {...line} opacity=".55" />
      <circle cx="14" cy="14" r="3" fill="currentColor" />
    </>
  ),
  success: (
    <path
      d="M14 23s-8.5-5-8.5-11.2A4.6 4.6 0 0114 9a4.6 4.6 0 018.5 2.8C22.5 18 14 23 14 23z"
      {...line}
      fill="currentColor"
      fillOpacity=".18"
      style={loop("beat")}
    />
  ),
  managers: (
    <>
      <path d="M8 10l12 8" {...line} opacity=".4" strokeDasharray="2 3" />
      <circle cx="8" cy="10" r="4" {...line} />
      <circle cx="20" cy="18" r="4" {...line} />
      <circle cx="8" cy="10" r="1.8" fill="currentColor" style={loop("move")} />
    </>
  ),
  product: (
    <>
      <path d="M10 8l-6 6 6 6" {...line} style={loop("nudge")} />
      <path d="M18 8l6 6-6 6" {...line} />
      <path d="M15.6 7l-3.2 14" {...line} style={loop("blink")} />
    </>
  ),
};

/** Small moving drawing for a team. The card around it needs the class "group". */
export default function TeamPicture({ name }) {
  return (
    <span
      className="grid size-14 shrink-0 place-items-center rounded-2xl border border-sky/45 bg-white text-blue transition-transform duration-450 ease-out-soft [--speed:2.6s] group-hover:scale-106 group-hover:[--speed:0.9s]"
      aria-hidden="true"
    >
      <svg className="size-1/2 overflow-visible" viewBox="0 0 28 28" fill="none">
        {pictures[name]}
      </svg>
    </span>
  );
}
