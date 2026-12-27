import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";

/**
 * Label, title and short text at the top of a section.
 * dark is for dark boxes: true (grey text) or "frost" (light blue text).
 * align: "left", "center" or "split" (the text sits on the right on large screens).
 */
export default function SectionHeader({
  label,
  title,
  text,
  align = "left",
  gap = "gap-5",
  dark = false,
  delay = 0,
  titleWidth = "max-w-155",
  textWidth = "max-w-130",
}) {
  const heading = (
    <>
      <Reveal y={14} delay={delay}>
        <Label>{label}</Label>
      </Reveal>
      <Reveal
        as="h2"
        y={18}
        delay={delay + 0.07}
        className={`w-full type-h2 ${titleWidth} ${dark ? "text-white" : ""}`}
      >
        {title}
      </Reveal>
    </>
  );
  const isSplit = align === "split";
  const intro = (
    <Reveal
      as="p"
      y={18}
      delay={delay + (isSplit ? 0.09 : 0.14)}
      className={`w-full type-lead text-balance ${textWidth} ${dark ? (dark === "frost" ? "text-frost" : "text-faint") : "text-body"} ${isSplit ? "lg:w-105" : ""}`}
    >
      {text}
    </Reveal>
  );

  if (isSplit)
    return (
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5 lg:w-155">{heading}</div>
        {intro}
      </div>
    );
  return (
    <div className={`flex flex-col ${gap} ${align === "center" ? "items-center text-center" : ""}`}>
      {heading}
      {intro}
    </div>
  );
}
