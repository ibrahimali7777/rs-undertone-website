const pictures = {
  // line that draws itself upwards
  sales: (
    <>
      <path d="M4 19.5h16" opacity={0.35} />
      <path
        d="M4.5 16 9 11.5l3.2 3.2L19 7.8"
        pathLength="1"
        strokeDasharray="1"
        className="animate-[draw-line_3.4s_ease-in-out_infinite]"
      />
      <path d="M15.2 7.6H19.2V11.6" className="animate-[draw-tip_3.4s_ease-in-out_infinite]" />
    </>
  ),
  // turning life-ring
  support: (
    <g className="origin-[12px_12px] animate-[life-ring_5s_ease-in-out_infinite]">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.6" />
      <path d="M9.45 9.45 6 6M14.55 9.45 18 6M14.55 14.55 18 18M9.45 14.55 6 18" />
    </g>
  ),
  // megaphone with sound
  press: (
    <>
      <g className="origin-[9px_12px] animate-[shout_2.6s_ease-in-out_infinite]">
        <path d="M4 10.2v3.6a1 1 0 0 0 1 1h2.2l6.3 3.4V5.8L7.2 9.2H5a1 1 0 0 0-1 1Z" />
        <path d="M7.4 14.9 8.6 19h2.2l-.9-3.2" />
      </g>
      <path d="M16.4 9.6a3.4 3.4 0 0 1 0 4.8" className="animate-[sound-out_1.6s_ease-in-out_infinite]" />
      <path d="M18.7 7.4a6.5 6.5 0 0 1 0 9.2" className="animate-[sound-out_1.6s_ease-in-out_0.28s_infinite]" />
    </>
  ),
};

/** Small moving drawing: "sales", "support" or "press". */
export default function ContactPicture({ name }) {
  return (
    <span
      className="flex size-12 items-center justify-center rounded-[14px] border border-[#cfe3ff] bg-[#eaf3ff] text-blue"
      aria-hidden="true"
    >
      <svg
        className="overflow-visible"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {pictures[name]}
      </svg>
    </span>
  );
}
