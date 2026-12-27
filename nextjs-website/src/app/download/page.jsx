import FaqSection from "@/components/layout/FaqSection";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Button from "@/components/ui/Button";
import Check from "@/components/ui/Check";
import Chip from "@/components/ui/Chip";
import IconTile from "@/components/ui/IconTile";
import Reveal from "@/components/ui/Reveal";
import { apps, downloadQuestions, requirements } from "@/data/download";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Download RS | Browser, desktop and phone apps",
  "Get RS for your browser, desktop or phone. Install in two minutes, record your next call from your own device and keep every note in sync.",
);

export default function DownloadPage() {
  return (
    <>
      <PageHero
        label="Download"
        title="Take notes on any device, without a bot."
        text="The extension covers online calls, the desktop app covers everything with sound and the phone app covers the rest."
        textClass="max-w-145 type-lead text-balance"
      />

      <Section id="content">
        <div className="grid auto-rows-fr gap-5 lg:grid-cols-3">
          {apps.map(({ icon, systems, title, text, points, button }, i) => (
            <Reveal
              key={title}
              y={28}
              delay={i * 0.09}
              className="flex flex-col gap-6 rounded-[20px] bg-white p-6 frame md:p-7 lg:p-8"
            >
              <div className="flex items-center justify-between">
                <IconTile icon={icon} />
                <Chip>{systems}</Chip>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="type-h3">{title}</h2>
                <p className="type-body text-balance text-body">{text}</p>
              </div>
              <ul className="flex flex-col gap-2.5 pb-2">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 type-body">
                    <Check look="round" />
                    {point}
                  </li>
                ))}
              </ul>
              <Button href="/#start" look={i ? "secondary" : "primary"}>
                {button}
              </Button>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section filled className="gap-8 md:gap-12">
        <SectionHeader
          label="Requirements"
          title="What you need to run RS on each device."
          text="RS is light. Check your device against the list and you are ready to install."
        />
        <div className="grid auto-rows-fr gap-5 md:grid-cols-3">
          {requirements.map(({ title, text }, i) => (
            <Reveal
              key={title}
              y={28}
              delay={0.07 + i * 0.09}
              className="flex flex-col gap-2.5 rounded-[20px] bg-page p-6 frame"
            >
              <h3 className="type-mono text-body">{title}</h3>
              <p className="type-body text-balance">{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <FaqSection
        className="gap-8 md:gap-12"
        label="Download questions"
        title="A few things worth knowing before you install."
        text="Short answers on accounts, which apps you need and what the extension can see."
        questions={downloadQuestions}
      />
    </>
  );
}
