import FaqSection from "@/components/layout/FaqSection";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Plans from "@/components/pricing/Plans";
import Check from "@/components/ui/Check";
import Reveal from "@/components/ui/Reveal";
import { plans, planTable, pricingQuestions } from "@/data/pricing";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Pricing | RS bot-free AI meeting notetaker",
  "Start free with five meetings a month, then pick Pro or Team when your whole team wants notes. Simple per-seat pricing, and no bot on any plan.",
);

function TableValue({ value }) {
  if (value === true) return <Check />;
  if (value === false) return <span className="h-0.5 w-3 rounded-xs bg-line-strong" />;
  return value;
}

/** Large table with all plans. Phones do not show it: the plans above already list everything. */
function ComparePlans() {
  const cells = "grid grid-cols-[1fr_repeat(3,120px)] items-center px-6 lg:grid-cols-[1fr_repeat(3,160px)]";
  return (
    <div className="hidden md:block">
      <Section filled className="gap-12">
        <SectionHeader
          label="Compare"
          title="Every plan and every feature, side by side."
          text="The bot-free recorder is the same on all three. Plans differ in how much you keep and share."
        />
        <Reveal y={28} delay={0.07} className="overflow-clip rounded-[20px] bg-page frame">
          <div className={`h-15 bg-panel ${cells}`}>
            <span className="type-mono text-body">Feature</span>
            {plans.map(({ name }) => (
              <span key={name} className="text-center type-strong">
                {name}
              </span>
            ))}
          </div>
          {planTable.map(([feature, ...values]) => (
            <div key={feature} className={`h-14 type-body edge-t ${cells}`}>
              <span>{feature}</span>
              {values.map((value, i) => (
                <span key={i} className="flex justify-center text-body">
                  <TableValue value={value} />
                </span>
              ))}
            </div>
          ))}
        </Reveal>
      </Section>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Pricing"
        title="Simple pricing, and no bot on any plan."
        text="Start free with five meetings a month. Upgrade when the whole team wants in."
        textClass="max-w-140 type-lead text-balance md:max-w-100 lg:max-w-140"
      />
      <Section id="content" space="first">
        <Reveal>
          <Plans />
        </Reveal>
      </Section>
      <ComparePlans />
      <FaqSection
        width="max-w-200"
        label="Pricing questions"
        title="Good things to know before you pick a plan."
        text="Short answers on trials, billing and changing plans, so nothing surprises you later."
        questions={pricingQuestions}
      />
    </>
  );
}
