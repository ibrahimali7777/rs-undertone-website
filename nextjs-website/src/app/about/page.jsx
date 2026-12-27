import FactCells from "@/components/about/FactCells";
import ScrollWords from "@/components/about/ScrollWords";
import StoryTimeline from "@/components/about/StoryTimeline";
import ValueCells from "@/components/about/ValueCells";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Img from "@/components/ui/Img";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import { manifesto, people } from "@/data/about";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "About RS | The team behind bot-free meeting notes",
  "Meet the small team building RS, the quiet AI notetaker, and read why we think a recorder should never join your call as an extra guest.",
);

function PersonCard({ image, place, name, role }) {
  return (
    <div className="group flex h-full flex-col gap-3 rounded-3xl bg-white px-2.5 pt-2.5 pb-4 frame transition-[outline-color] duration-400 hover:outline-sky md:gap-4 md:px-3 md:pt-3 md:pb-5">
      <div className="relative h-47.5 overflow-clip rounded-[14px] bg-panel md:h-75">
        <Img
          src={`/images/${image}`}
          alt={name}
          sizes="(min-width: 1200px) 270px, (min-width: 810px) 45vw, 45vw"
          className="size-full object-cover object-top transition-[scale] duration-600 ease-out-soft group-hover:scale-106"
        />
        {/* Appears while the mouse is on the card */}
        <p className="absolute inset-x-3 bottom-0.5 flex items-center gap-2 rounded-xl bg-white/94 px-3.5 py-2.5 type-mono opacity-0 transition-opacity duration-400 ease-out-soft group-hover:opacity-100">
          <span className="size-2 shrink-0 rounded-full bg-blue" />
          {place}
        </p>
      </div>
      <div className="flex flex-col gap-1 px-2">
        <h3 className="type-h4">{name}</h3>
        <p className="type-body text-balance text-body">{role}</p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="We think meetings go better with nobody typing."
        text="RS is a small team building a quiet notetaker: one that listens well and stays out of the way."
      />

      <Section id="content" space="pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-22 lg:pb-24" className="gap-12 md:gap-18">
        <div className="flex max-w-250 flex-col gap-7">
          <Reveal y={14}>
            <Label>Why we exist</Label>
          </Reveal>
          <Reveal delay={0.07}>
            <ScrollWords>{manifesto}</ScrollWords>
          </Reveal>
        </div>
        <Reveal delay={0.07}>
          <FactCells />
        </Reveal>
      </Section>

      <Section className="gap-10 md:flex-row lg:gap-16">
        <div className="md:min-w-0 md:flex-1">
          <SectionHeader
            label="Our story"
            title="It started with an awkward guest."
            text="Four moments that shaped the product, from one uncomfortable sales call to where we are today."
            textWidth="max-w-100"
          />
        </div>
        <Reveal delay={0.09} className="md:min-w-0 md:flex-1">
          <StoryTimeline />
        </Reveal>
      </Section>

      <Section filled>
        <SectionHeader
          label="What we value"
          title="The three rules we build every feature by."
          text="They are simple on purpose. Every feature has to pass all three before it ships."
        />
        <Reveal delay={0.07}>
          <ValueCells />
        </Reveal>
      </Section>

      <Section>
        <SectionHeader
          label="The team"
          title="We are a small team, and that is on purpose."
          text="Twelve people across four time zones. Here are a few of the faces behind the notes."
        />
        <div className="grid auto-rows-fr grid-cols-2 gap-5 lg:grid-cols-4">
          {people.map((person, i) => (
            <Reveal key={person.name} delay={0.07 + i * 0.09}>
              <PersonCard {...person} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
