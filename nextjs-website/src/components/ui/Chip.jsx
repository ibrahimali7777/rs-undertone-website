/** Small rounded note in the corner of a card. */
export default function Chip({ highlight = false, children }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 type-mono whitespace-nowrap text-body frame ${highlight ? "bg-ice outline-sky" : "bg-page"}`}
    >
      {children}
    </span>
  );
}
