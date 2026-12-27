import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { numbers } from "@/data/home";
import VoiceFlow from "./VoiceFlow";

/** Three numbers and the picture of many voices that become one note. */
export default function Numbers() {
  return (
    <Section space="large" sides="px-2.5 md:px-4" width="max-w-292" className="gap-10 md:gap-12">
      <div className="px-2.5 md:px-4">
        <SectionHeader
          align="center"
          label="By the numbers"
          title="Every voice in the room. One clean set of notes."
          text="RS hears what you hear, on any app or in person, and turns it into notes your whole team can use."
        />
      </div>
      <div className="grid edge-t edge-b md:grid-cols-3">
        {numbers.map(({ value, text, width = "max-w-50" }, i) => (
          <div
            key={value}
            className={`flex flex-col items-center gap-2.5 px-5 py-7 text-center md:px-6 md:py-9 ${i ? "max-md:edge-t md:edge-l" : ""}`}
          >
            <Reveal as="p" y={18} delay={0.07 + i * 0.09} className="type-stat">
              {value}
            </Reveal>
            <Reveal as="p" y={18} delay={0.14 + i * 0.09} className={`type-body text-balance text-body ${width}`}>
              {text}
            </Reveal>
          </div>
        ))}
      </div>
      <div className="px-2.5 md:px-4">
        <Reveal
          y={28}
          delay={0.14}
          className="relative h-160 overflow-clip rounded-[20px] bg-[linear-gradient(160deg,#0b2255_0%,#071231_55%,#050b1f_100%)] outline -outline-offset-1 outline-white/10 md:h-95 md:rounded-3xl lg:h-100"
        >
          <VoiceFlow />
          <p className="absolute top-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3.5 py-1.75 type-button whitespace-nowrap text-white outline -outline-offset-1 outline-white/10">
            Many voices in, one note out
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
