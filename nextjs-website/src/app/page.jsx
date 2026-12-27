import BotCompare from "@/components/home/BotCompare";
import CaptureTypes from "@/components/home/CaptureTypes";
import CustomerNames from "@/components/home/CustomerNames";
import HomeHero from "@/components/home/HomeHero";
import HowItWorks from "@/components/home/HowItWorks";
import Numbers from "@/components/home/Numbers";
import Product from "@/components/home/Product";
import ReviewDeck from "@/components/home/ReviewDeck";
import RoleTabs from "@/components/home/RoleTabs";
import SharedMemory from "@/components/home/SharedMemory";
import { QuestionList } from "@/components/layout/FaqSection";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { homeQuestions } from "@/data/home";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "RS | Bot-free AI notetaker for every meeting",
  "RS records meetings from your own device and writes the transcript, summary and action items. No bot joins your call, online or in person.",
);

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CustomerNames />
      <CaptureTypes />
      <Numbers />
      <Product />
      <HowItWorks />
      <SharedMemory />

      <Section id="teams" space="large" className="gap-10 md:gap-14">
        <SectionHeader
          align="split"
          label="Built for every team"
          title="From solo founders to large companies, it fits."
          text="Each team gets notes in its own shape, sent to the tools it already works in every day."
          titleWidth="md:max-w-135 lg:max-w-none"
        />
        <Reveal delay={0.07}>
          <RoleTabs />
        </Reveal>
      </Section>

      <Section space="large" className="gap-10 md:gap-14">
        <SectionHeader
          align="center"
          label="Why bot-free"
          title="The notes you want, without the awkward guest."
          text="Meeting bots change how people talk. RS stays on your side of the screen and out of the way."
        />
        <Reveal delay={0.07} className="mx-auto w-full max-w-250">
          <BotCompare />
        </Reveal>
      </Section>

      <Section space="large" className="gap-10 md:gap-12">
        <SectionHeader
          label="What teams say"
          title="Four teams, in their own words."
          text="Pick a person to read what changed for their team once the bot left the call."
          titleWidth="max-w-115"
          textWidth="max-w-115"
        />
        <Reveal delay={0.07}>
          <ReviewDeck />
        </Reveal>
      </Section>

      <Section id="faq" space="large" className="gap-10 lg:flex-row lg:gap-16">
        <div className="lg:w-100">
          <SectionHeader
            label="FAQ"
            title="Questions people ask us first."
            text="Short, straight answers about bots, consent, apps and the free plan."
            titleWidth="md:max-w-100 lg:max-w-none"
            textWidth="max-w-90"
          />
        </div>
        <div className="min-w-0 lg:flex-1">
          <QuestionList questions={homeQuestions} delay={0.09} />
        </div>
      </Section>
    </>
  );
}
