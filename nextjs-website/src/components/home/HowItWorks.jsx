import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Check from "@/components/ui/Check";
import Reveal from "@/components/ui/Reveal";
import { differences } from "@/data/home";
import ScrollSteps from "./ScrollSteps";

/** Four steps that light up while scrolling, and what makes RS different. */
export default function HowItWorks() {
  return (
    <Section id="how" space="large" className="gap-10 md:gap-14">
      <SectionHeader
        align="split"
        label="How it works"
        title="From first install to shared notes in four steps."
        text="There is nothing to schedule and no bot to invite. Set it up once, then simply turn up to your meetings."
        titleWidth="md:max-w-135 lg:max-w-none"
      />
      <Reveal delay={0.07}>
        <ScrollSteps />
      </Reveal>
      <Reveal y={28} delay={0.14} className="overflow-clip rounded-[20px] bg-white shadow-soft frame">
        <Reveal as="h3" y={18} delay={0.28} className="px-5 py-4.5 type-h4 md:px-7 md:py-5">
          What makes RS different
        </Reveal>
        <div className="grid md:grid-cols-2">
          {differences.map(({ title, text }, i) => {
            const delay = 0.35 + (i % 2) * 0.09;
            return (
              <div
                key={title}
                className={`flex items-start gap-3.5 p-5 edge-t md:px-7 md:py-6 ${i % 2 ? "md:edge-l" : ""}`}
              >
                <Reveal y={28} delay={delay}>
                  <Check look="large" />
                </Reveal>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <Reveal as="p" y={18} delay={delay + 0.09} className="type-strong text-balance">
                    {title}
                  </Reveal>
                  <Reveal as="p" y={18} delay={delay + 0.16} className="type-small text-balance text-body">
                    {text}
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
