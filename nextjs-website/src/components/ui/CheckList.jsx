import Check from "./Check";

/** Lines of text, each with a tick in front. */
export default function CheckList({ items, className = "gap-3.5" }) {
  return (
    <ul className={`flex flex-col text-balance ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check />
          <span className="min-w-0 flex-1 type-body">{item}</span>
        </li>
      ))}
    </ul>
  );
}
