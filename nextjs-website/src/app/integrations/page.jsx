import FaqSection from "@/components/layout/FaqSection";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Chip from "@/components/ui/Chip";
import IconTile from "@/components/ui/IconTile";
import Reveal from "@/components/ui/Reveal";
import { integrationQuestions, integrations } from "@/data/integrations";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Integrations | Send RS notes to your tools",
  "Send every RS note to the tools your team already uses: CRM, docs, chat, calendar and task apps, plus API and MCP access for AI agents.",
);

/** Dark window with a question to RS and its answer. */
function Terminal() {
  return (
    <div className="overflow-clip rounded-[18px] bg-white/4 outline -outline-offset-1 outline-white/10 lg:min-w-0 lg:flex-1">
      <div className="flex gap-1.5 px-4 py-3 edge-b edge-color-white/8" aria-hidden="true">
        <span className="size-2 rounded-full bg-coral" />
        <span className="size-2 rounded-full bg-azure" />
        <span className="size-2 rounded-full bg-sky-soft" />
      </div>
      <div className="flex flex-col gap-2.5 p-5 type-mono text-balance">
        <p>&gt; ask RS “What did Northfield say about pricing?”</p>
        <p className="text-blue">from 3 meetings</p>
        <p className="opacity-70">
          They are fine with the annual plan if onboarding is included. Raised on 4 and 11 March.
        </p>
        <span className="h-4 w-2 animate-[caret-soft_0.6s_ease-in-out_infinite_alternate] rounded-xs bg-sky" />
      </div>
    </div>
  );
}

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        label="Integrations"
        title="Your notes, already where you work."
        text="Every summary, action item and transcript can go to the tools your team uses, and your AI agents can read them too."
        textClass="max-w-145 type-lead text-balance"
        buttons={[
          { href: "/#start", text: "Start free" },
          { href: "/contact", text: "Talk to us" },
        ]}
      />

      <Section id="content" className="gap-8 md:gap-12">
        <SectionHeader
          label="Connect"
          title="Send your notes anywhere, in a single click."
          text="Turn on what you need. Every connection follows the same sharing rules as the note itself."
        />
        <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map(({ icon, title, text, beta }, i) => (
            <Reveal
              key={title}
              y={28}
              delay={0.07 + (i % 3) * 0.09}
              className="flex flex-col gap-4.5 rounded-[20px] bg-white p-6 frame md:p-7"
            >
              <div className="flex items-center justify-between">
                <IconTile icon={icon} />
                <Chip highlight={beta}>{beta ? "Beta" : "Live"}</Chip>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="type-h4">{title}</h3>
                <p className="type-body text-balance text-body">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal
          y={28}
          className="flex flex-col gap-7 rounded-[28px] bg-coal px-5.5 py-7 text-white md:gap-9 md:p-11 lg:flex-row lg:items-center lg:gap-14 lg:p-14"
        >
          <div className="flex flex-col gap-5 lg:min-w-0 lg:flex-1">
            <p className="type-mono text-sky">For developers</p>
            <h2 className="max-w-155 type-h2">Let your AI agents work from every meeting.</h2>
            <p className="max-w-107.5 type-lead text-balance opacity-70">
              Connect any AI agent over MCP or call the API. It reads only what the person asking is allowed to see.
            </p>
          </div>
          <Terminal />
        </Reveal>
      </Section>

      <FaqSection
        className="gap-8 md:gap-12"
        filled
        label="Integration questions"
        title="Good to know before you connect anything."
        text="Short answers on cost, who can connect a tool and which plans include the API."
        questions={integrationQuestions}
      />
    </>
  );
}
