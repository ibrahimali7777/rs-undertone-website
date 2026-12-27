/**
 * Page title whose words float up one after the other and get sharp. Plain CSS, so it starts right away.
 * `accent` is a word that gets the light blue italic font.
 */
export default function SplitTitle({ children, stagger = 0.06, delay = 0.18, accent, className = "" }) {
  const words = children.trim().split(/\s+/);
  const accentAt = words.indexOf(accent);
  // The accent word waits one beat longer, and so does the word after it
  const beat = (i) => (accentAt < 0 || i < accentAt ? i : i === accentAt ? i + 1 : i + 2);
  return (
    <h1
      className={`split-blur ${className}`}
      style={{ "--split-from": "translateY(22px)", "--split-time": "0.9s", "--split-curve": "var(--ease-out-soft)" }}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span
              className={`split-piece ${i === accentAt ? "font-serif font-normal tracking-[-0.02em] text-frost italic" : ""}`}
              style={{ animationDelay: `${(delay + beat(i) * stagger).toFixed(2)}s` }}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </h1>
  );
}
