/** Small star that marks text written by RS. */
export default function Sparkle({ size = 14, width = 1.2 }) {
  return (
    <svg className="shrink-0 text-blue" width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M7 1l1.5 4.1L12.6 6.6 8.5 8.1 7 12.2 5.5 8.1 1.4 6.6l4.1-1.5L7 1z"
        stroke="currentColor"
        strokeWidth={width}
        strokeLinejoin="round"
      />
    </svg>
  );
}
