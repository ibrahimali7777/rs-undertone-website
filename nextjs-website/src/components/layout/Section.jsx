import SectionRule from "./SectionRule";

const spaces = {
  normal: "py-14 md:py-20 lg:py-24",
  first: "pt-10 pb-14 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24", // right below the page title
  large: "py-16 md:py-22 lg:py-26", // home page
};

/** The two thin vertical lines that frame the content of every section. `filled` makes the middle white. */
export function GridLines({ filled = false }) {
  return (
    <div className="absolute inset-0 px-2.5 md:px-4" aria-hidden="true">
      <div className={`mx-auto h-full w-full max-w-292 border-x border-rail/30 ${filled ? "bg-white" : ""}`} />
    </div>
  );
}

/** One section of a page: the line on top, the vertical lines and a centred column for the content. */
export default function Section({
  id,
  space = "normal",
  sides = "px-5 md:px-8",
  width = "max-w-284",
  filled = false,
  rule = true,
  className = "gap-9 md:gap-12",
  children,
}) {
  return (
    <>
      {rule && <SectionRule />}
      <section id={id} className={`relative ${sides} ${spaces[space] ?? space}`}>
        <GridLines filled={filled} />
        <div className={`relative mx-auto flex w-full flex-col ${width} ${className}`}>{children}</div>
      </section>
    </>
  );
}
