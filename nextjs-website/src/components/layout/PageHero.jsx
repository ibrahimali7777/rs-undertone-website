import Button from "@/components/ui/Button";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import SoundField from "@/components/ui/SoundField";
import SplitTitle from "@/components/ui/SplitTitle";

/** Night-to-ice background with moving sound bars. It fills its parent. */
export function HeroBackground({ glow = "h-70", children }) {
  return (
    <div
      className="absolute inset-0 overflow-clip bg-[linear-gradient(#030a1f_0%,#0a1f4d_42%,#2459c9_78%,#7db8ff_94%,#d8f4ff_100%)]"
      aria-hidden="true"
    >
      <div
        className={`absolute inset-x-0 bottom-0 bg-[radial-gradient(55%_100%_at_50%_100%,rgba(216,244,255,0.85)_0%,rgba(125,184,255,0.4)_38%,rgba(125,184,255,0)_100%)] ${glow}`}
      />
      {children}
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[linear-gradient(90deg,transparent,#ffffff_28%,#ffffff_72%,transparent)]" />
    </div>
  );
}

/**
 * Blue top of every page: label, title, text and up to two buttons.
 * buttons: [{ href, text }] – the first is white, the second see-through.
 * align="left" is for articles and legal pages; `top` replaces the label.
 */
export default function PageHero({
  label,
  top,
  title,
  text,
  buttons = [],
  align = "center",
  width = "max-w-190",
  textClass = "max-w-140 type-lead text-balance",
  bottom = "lg:pb-34",
  clear,
}) {
  return (
    <section className={`relative px-5 pt-32 pb-24 md:px-8 md:pt-42 md:pb-30 lg:pt-46 ${bottom}`}>
      <HeroBackground>
        <SoundField clear={clear} className="inset-0" />
      </HeroBackground>
      <div
        className={`relative mx-auto flex flex-col ${width} ${align === "center" ? "items-center gap-6 text-center" : "items-start gap-5"}`}
      >
        <Reveal y={14} delay={0.08}>
          {top ?? <Label tone="night">{label}</Label>}
        </Reveal>
        <SplitTitle className="w-full type-h1 text-white">{title}</SplitTitle>
        <Reveal as="p" y={16} delay={0.6} duration={0.8} className={`w-full text-frost ${textClass}`}>
          {text}
        </Reveal>
        {buttons.length > 0 && (
          <div className="flex gap-3 pt-2">
            {buttons.map(({ href, text }, i) => (
              <Reveal key={text} y={14} delay={0.78 + i * 0.1}>
                <Button href={href} look={i ? "glass" : "secondary"}>
                  {text}
                </Button>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
