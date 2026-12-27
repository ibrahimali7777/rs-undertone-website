import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import TeamCards from "@/components/teams/TeamCards";
import Button from "@/components/ui/Button";
import PatternField from "@/components/ui/PatternField";
import Reveal from "@/components/ui/Reveal";
import { otherMeetings } from "@/data/teams";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Solutions | RS AI meeting notes for every team",
  "See how sales, recruiting, founders, customer success, managers and product teams use RS to get meeting notes in the shape they already use.",
);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        title="One quiet notetaker, shaped for every team."
        text="Same recorder, same privacy. Each team gets notes in the format it already works in."
        buttons={[
          { href: "/#start", text: "Start free" },
          { href: "/contact", text: "Talk to us" },
        ]}
      />

      <Section id="content" className="gap-8 md:gap-12">
        <SectionHeader
          label="By team"
          title="Pick your team and see how the notes fit."
          text="Each page shows the template, the fields RS fills and how a normal week changes."
        />
        <TeamCards />
      </Section>

      <Section filled>
        <Reveal
          y={28}
          className="relative flex flex-col gap-7 overflow-clip rounded-[28px] bg-panel px-6 py-7 frame md:gap-8 md:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-14"
        >
          <div className="absolute right-0 bottom-0 h-[46%] w-full md:h-full md:w-1/2 lg:w-[64%]">
            <PatternField color="#2459c9" highlight="#5ad1ff" fade="left" />
          </div>
          <div className="relative flex w-full max-w-120 flex-col gap-5">
            <h2 className="type-h2">Do not see your team on the list yet?</h2>
            <p className="type-lead text-balance text-body">
              RS works for any meeting. Tell us how yours run and we will suggest a template.
            </p>
            <Button href="/contact" look="primary">
              Talk to us
            </Button>
          </div>
          <ul className="relative flex flex-wrap gap-2.5 lg:w-100 lg:justify-end">
            {otherMeetings.map((name) => (
              <li
                key={name}
                className="flex items-center gap-2 rounded-full bg-white py-2.25 pr-3.5 pl-3 type-button whitespace-nowrap frame"
              >
                <span className="size-1.5 rounded-full bg-blue" />
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </>
  );
}
