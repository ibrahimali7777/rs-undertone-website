const tones = {
  sky: { box: "bg-mist outline-ice py-1.5 pr-3 pl-2.5 gap-2", bar: "bg-blue", text: "text-blue" },
  night: { box: "bg-white/10 outline-white/24 py-1.5 pr-3 pl-2.5 gap-2", bar: "bg-ice", text: "text-frost" },
  glass: { box: "bg-white/8 outline-white/24 py-1.75 pr-3.5 pl-3 gap-2.5", bar: "bg-ice", text: "text-frost" },
};

/** Small rounded label with a sound wave, shown above titles. */
export default function Label({ tone = "sky", children }) {
  const { box, bar, text } = tones[tone];
  return (
    <div className={`flex w-fit items-center rounded-full outline -outline-offset-1 ${box}`}>
      <span className="flex h-3 items-center gap-0.5" aria-hidden="true">
        {["h-1.5", "h-3", "h-2", "h-1"].map((height, i) => (
          <span key={i} className={`w-0.5 rounded-[1px] ${height} ${bar}`} />
        ))}
      </span>
      <p className={`type-badge whitespace-nowrap ${text}`}>{children}</p>
    </div>
  );
}
