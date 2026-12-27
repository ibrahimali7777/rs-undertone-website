import { GridLines } from "@/components/layout/Section";
import { HeroBackground } from "@/components/layout/PageHero";
import Button from "@/components/ui/Button";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import SoundField from "@/components/ui/SoundField";
import SplitTitle from "@/components/ui/SplitTitle";
import LiveNote from "./LiveNote";

/** Height, speed and start of each bar in the RS sign. */
const signBars = [
  ["h-4", 0.9],
  ["h-7.5", 0.7],
  ["h-11", 1.1],
  ["h-6.5", 0.8],
  ["h-3.5", 1],
];

/** The dark square with sound bars between the blue top and the live note. */
function RecordingSign() {
  return (
    <div className="absolute inset-x-0 -bottom-11 z-2 flex justify-center" aria-hidden="true">
      <div className="flex size-22 items-center justify-center gap-1.25 rounded-3xl bg-[linear-gradient(155deg,#0a1f4d_0%,#030a1f_62%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_0_6px_rgba(255,255,255,0.22),0_16px_36px_-14px_rgba(36,89,201,0.6)] outline -outline-offset-1 outline-white/28">
        {signBars.map(([height, seconds], i) => (
          <span
            key={i}
            className={`w-1.5 rounded-[3px] bg-[linear-gradient(#ffffff,#7db8ff)] ${height}`}
            style={{ animation: `sign-bars ${seconds}s cubic-bezier(.45,0,.55,1) ${i * 0.12}s infinite alternate` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomeHero() {
  const fact = "flex items-center gap-2 type-badge text-ink/62";
  const dot = <span className="size-1.25 rounded-[1px] bg-blue" />;
  return (
    <section id="hero" className="relative overflow-clip">
      <div className="relative z-1 px-5 pt-36 pb-40 md:px-8 md:pt-46 md:pb-48 lg:pt-50 lg:pb-52">
        <HeroBackground glow="h-95">
          <Reveal y={0} duration={1} className="absolute inset-0">
            <SoundField sidesFrom={700} className="inset-0" />
          </Reveal>
        </HeroBackground>
        <div className="relative mx-auto flex max-w-215 flex-col items-center gap-6 text-center md:gap-7">
          <Reveal y={14} delay={0.1}>
            <Label tone="glass">No bot in your calls. Ever.</Label>
          </Reveal>
          <SplitTitle
            accent="quietly"
            stagger={0.09}
            delay={0.2}
            className="w-full type-display text-white md:max-w-140 lg:max-w-none"
          >
            Every meeting, quietly noted.
          </SplitTitle>
          <Reveal
            as="p"
            y={16}
            delay={0.75}
            duration={0.8}
            className="w-full max-w-135 type-lead text-balance text-frost opacity-90"
          >
            RS records on your own device, then writes the transcript, the summary and the follow-ups. No bot ever joins
            the call.
          </Reveal>
          <div className="flex gap-3">
            <Reveal y={14} delay={0.95}>
              <Button href="/#start">Start free</Button>
            </Reveal>
            <Reveal y={14} delay={1.05}>
              <Button href="/#how" look="glass">
                See how it works
              </Button>
            </Reveal>
          </div>
        </div>
        <RecordingSign />
      </div>

      <div className="relative flex flex-col items-center bg-[linear-gradient(rgba(125,184,255,0.5)_0%,rgba(125,184,255,0.14)_26%,rgba(125,184,255,0)_58%)] px-5 pt-13 pb-14 md:px-8 md:pb-18 lg:pb-20">
        <GridLines />
        <div className="absolute inset-x-8 top-5 mx-auto hidden max-w-260 justify-between md:flex">
          <p className={fact}>{dot}Recorded on your device</p>
          <p className={fact}>0 bots in the call{dot}</p>
        </div>
        <div className="relative h-23 w-0.5 bg-[linear-gradient(#2459c9,rgba(36,89,201,0.15))]" aria-hidden="true">
          <span className="absolute -left-0.5 size-1.5 animate-[drop_2s_cubic-bezier(.5,0,.8,.6)_infinite] rounded-full bg-blue shadow-[0_0_10px_2px_rgba(36,89,201,0.55)]" />
        </div>
        <Reveal y={28} delay={0.15} duration={0.8} className="relative w-full max-w-260">
          <LiveNote />
        </Reveal>
      </div>
    </section>
  );
}
