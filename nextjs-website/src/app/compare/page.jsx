import ComparisonTable from "@/components/compare/ComparisonTable";
import SameCall from "@/components/compare/SameCall";
import FaqSection from "@/components/layout/FaqSection";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import IconTile from "@/components/ui/IconTile";
import Reveal from "@/components/ui/Reveal";
import { reasons, switchingQuestions } from "@/data/compare";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "RS vs meeting bots | Compare AI notetakers",
  "Compare RS with meeting bots and notes by hand: who joins the call, what gets captured, how notes are shared and what your guests see.",
);

export default function ComparePage() {
  const gap = "gap-8 md:gap-12";
  return (
    <>
      <PageHero
        label="Compare"
        title="RS or a meeting bot, side by side."
        text="Most AI notetakers send a bot into your call. Here is how listening from your own device compares."
        textClass="max-w-145 type-lead text-balance"
        buttons={[
          { href: "/#start", text: "Start free" },
          { href: "/pricing", text: "See pricing" },
        ]}
      />

      <Section id="content" className={gap}>
        <SectionHeader
          label="Side by side"
          title="The short version, if you only have a minute."
          text="The same notes without a new guest in the room, and it works where bots cannot go."
        />
        <Reveal y={28} delay={0.07}>
          <ComparisonTable />
        </Reveal>
        <Reveal as="p" y={18} delay={0.14} className="type-small text-balance text-body">
          Based on how bot-based notetakers usually work. Some offer partial options, so check the tool you use today.
        </Reveal>
      </Section>

      <Section className="gap-12">
        <SectionHeader
          label="Same call, two ways"
          title="One client call, told twice from start to finish."
          text="The same thirty minutes, once with a meeting bot in the room and once with RS on your device."
        />
        <Reveal y={28} delay={0.07}>
          <SameCall />
        </Reveal>
      </Section>

      <Section filled className={gap}>
        <SectionHeader
          label="Why teams switch"
          title="The three reasons teams give us most often."
          text="We asked teams why they moved away from meeting bots. These came up again and again."
        />
        <Reveal
          delay={0.07}
          className="grid auto-rows-fr gap-px overflow-clip rounded-3xl bg-line frame md:grid-cols-3"
        >
          {reasons.map(({ icon, title, text }, i) => (
            <Reveal
              key={title}
              y={0}
              delay={0.19 + i * 0.1}
              className="flex flex-col gap-4 bg-white p-8 md:p-5.5 lg:p-8"
            >
              <div className="flex items-center justify-between">
                <IconTile icon={icon} />
                <span className="type-mono text-muted">0{i + 1}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="type-h4">{title}</h3>
                <p className="type-body text-balance text-body">{text}</p>
              </div>
            </Reveal>
          ))}
        </Reveal>
      </Section>

      <FaqSection
        className="gap-8 md:gap-12"
        label="Switching questions"
        title="Thinking about switching from a meeting bot?"
        text="Moving over takes a few minutes. Here is what happens to your old notes and habits."
        questions={switchingQuestions}
      />
    </>
  );
}
