import CardGrid from "@/components/layout/CardGrid";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Check from "@/components/ui/Check";
import MiniDemo from "@/components/ui/MiniDemo";
import Reveal from "@/components/ui/Reveal";
import { mainFeatures, moreFeatures } from "@/data/features";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Features | Record, write and ask with RS AI notes",
  "See how RS records any conversation without a bot, writes notes in your own template and lets you ask questions across every call.",
);

/** Text on one side and a moving demo on the other. Every second row is turned around. */
function FeatureRow({ demo, label, title, text, points, turned }) {
  const start = turned ? 0.09 : 0;
  return (
    <div className="flex flex-col gap-7 md:flex-row md:items-center md:gap-8 lg:gap-16">
      <div className={`flex flex-col gap-4.5 md:min-w-0 md:flex-1 ${turned ? "order-last" : ""}`}>
        <Reveal as="p" y={18} delay={start} className="type-mono text-body">
          {label}
        </Reveal>
        <Reveal as="h2" y={18} delay={start + 0.07} className="type-h2">
          {title}
        </Reveal>
        <Reveal as="p" y={18} delay={start + 0.14} className="max-w-85 type-lead text-balance text-body">
          {text}
        </Reveal>
        <ul className="flex flex-col gap-3">
          {points.map((point, i) => (
            <li key={point} className="flex items-start gap-3">
              <Reveal as="span" y={28} delay={start + 0.21 + i * 0.07}>
                <Check />
              </Reveal>
              <Reveal as="span" y={18} delay={start + 0.3 + i * 0.07} className="min-w-0 flex-1 type-body text-balance">
                {point}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-75 overflow-clip rounded-3xl md:h-85 md:min-w-0 md:flex-1">
        <Reveal delay={turned ? 0 : 0.09} className="size-full">
          <MiniDemo mode={demo} />
        </Reveal>
      </div>
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        label="Features"
        title="Everything a meeting leaves behind, written for you."
        text="Record without a bot, get notes in your own format, then ask across every call you have had."
      />

      <Section id="content" space="first" className="gap-9 md:gap-24">
        {mainFeatures.map((feature, i) => (
          <FeatureRow key={feature.demo} {...feature} turned={i % 2 === 1} />
        ))}
      </Section>

      <Section filled>
        <SectionHeader
          label="And the rest"
          title="The small things that save real time each week."
          text="Every plan has the same recorder. These come along with it, ready from the first call."
        />
        <CardGrid cards={moreFeatures} />
      </Section>
    </>
  );
}
