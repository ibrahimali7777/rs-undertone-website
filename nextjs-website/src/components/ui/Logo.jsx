/** The five sound bars with the name. It takes the text colour of its parent. */
export default function Logo() {
  return (
    <span className="flex w-fit items-center gap-2.25 transition-colors duration-300">
      <span className="flex h-5.5 items-center gap-[2.5px]" aria-hidden="true">
        {["h-2", "h-5.5", "h-3.5", "h-4.5", "h-1.75"].map((height, i) => (
          <span key={i} className={`w-1 rounded-xs bg-current ${height}`} />
        ))}
      </span>
      <span className="type-logo">RS</span>
    </span>
  );
}
