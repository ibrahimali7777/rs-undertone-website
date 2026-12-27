import FaqSection from "@/components/layout/FaqSection";
import NightPanel from "@/components/layout/NightPanel";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import EncryptionFlow from "@/components/security/EncryptionFlow";
import PrivacyControls from "@/components/security/PrivacyControls";
import IconTile from "@/components/ui/IconTile";
import Reveal from "@/components/ui/Reveal";
import { commitments, promises, securityQuestions } from "@/data/security";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Security and privacy | RS bot-free AI notetaker",
  "How RS keeps your meetings private: recording happens on your own device, no bot joins the call, and you decide what is kept or deleted.",
);

export default function SecurityPage() {
  return (
    <>
      <PageHero
        label="Security"
        title="Your meetings stay yours, start to finish."
        text="Recorded on your device, encrypted on the way and at rest, and never used to train AI models."
      />

      <Section id="content" space="first">
        <NightPanel className="flex flex-col gap-7 rounded-[20px] px-6 py-8 md:gap-10 md:rounded-[28px] md:px-9 md:py-11 lg:p-14">
          <div className="relative">
            <SectionHeader
              dark="frost"
              gap="gap-4"
              delay={0.14}
              label="Our promise"
              title="Three numbers we are happy to be held to."
              text="Not promises for later. This is how RS already works on every plan today."
            />
          </div>
          <div className="relative grid auto-rows-fr gap-4 md:grid-cols-3">
            {promises.map(({ value, text }, i) => (
              <Reveal
                key={text}
                y={28}
                delay={0.21 + i * 0.09}
                className="flex flex-col gap-2 rounded-[20px] bg-white/5 p-6 text-white outline -outline-offset-1 outline-white/30 backdrop-blur-[8px]"
              >
                <p className="type-stat">{value}</p>
                <p className="type-body text-balance opacity-75">{text}</p>
              </Reveal>
            ))}
          </div>
        </NightPanel>
      </Section>

      <Section>
        <SectionHeader
          label="How it is protected"
          title="Follow one recording, from your call to your notes."
          text="Pick a step, then switch who is looking. Without your key, every line is only noise."
        />
        <Reveal delay={0.07}>
          <EncryptionFlow />
        </Reveal>
      </Section>

      <Section className="gap-12">
        <SectionHeader
          label="Try the controls"
          title="You decide what happens to every recording."
          text="Flip the switches and watch the life of one recording change with them."
          titleWidth="max-w-130"
          textWidth="max-w-110 text-wrap"
        />
        <Reveal delay={0.07}>
          <PrivacyControls />
        </Reveal>
      </Section>

      <Section>
        <SectionHeader
          label="How we handle data"
          title="Six commitments, written in plain words."
          text="No legal language here. The full policy is linked in the footer for the detail."
          textWidth="max-w-130 md:max-w-100 lg:max-w-130"
        />
        <Reveal
          delay={0.07}
          className="grid auto-rows-fr gap-px overflow-clip rounded-3xl bg-line frame md:grid-cols-2 lg:grid-cols-3"
        >
          {commitments.map(({ icon, title, text }, i) => (
            <Reveal
              key={title}
              y={0}
              delay={0.19 + (i % 3) * 0.1}
              className="flex flex-col gap-4 bg-white px-5.5 py-6 md:p-8"
            >
              <IconTile icon={icon} raised />
              <div className="flex flex-col gap-2">
                <h3 className="type-h4">{title}</h3>
                <p className="type-body text-balance text-body">{text}</p>
              </div>
            </Reveal>
          ))}
        </Reveal>
      </Section>

      <FaqSection
        filled
        width="max-w-200"
        label="Security questions"
        title="What security teams ask us before they sign."
        text="Straight answers on audio, access, consent and deleting everything you have stored."
        questions={securityQuestions}
      />
    </>
  );
}
