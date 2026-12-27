/** The six blues that the animated drawings share. */
export const blues = ["#2459c9", "#7db8ff", "#5ad1ff", "#4f86f7", "#9cc8ff", "#0a1f4d"];

/** "#2459c9" with 0.5 becomes "rgba(36, 89, 201, 0.5)". */
export function withAlpha(hex, alpha) {
  const value = parseInt(hex.slice(1), 16);
  return `rgba(${value >> 16}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
}
