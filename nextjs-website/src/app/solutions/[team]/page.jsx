import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import PointSteps from "@/components/teams/PointSteps";
import TeamCards from "@/components/teams/TeamCards";
import TimeBack from "@/components/teams/TimeBack";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { teams } from "@/data/teams";
import { pageInfo } from "@/lib/metadata";

const findTeam = async (params) => {
  const { team: slug } = await params;
  return teams.find((team) => team.slug === slug);
};

// Every team in src/data/teams.js gets its own page. Other addresses show the "not found" page.
export const dynamicParams = false;
export const generateStaticParams = () => teams.map(({ slug }) => ({ team: slug }));

export async function generateMetadata({ params }) {
  const { name, description } = await findTeam(params);
  return pageInfo(`RS for ${name} | Bot-free AI meeting notes`, description);
}

/** A filled-in note, the way this team gets it. */
function NoteTemplate({ name, fields, color }) {
  return (
    <Reveal y={28} delay={0.09} className="overflow-clip rounded-3xl bg-page shadow-soft frame">
      <div className="h-1.5" style={{ background: color }} />
      <div className="p-5.5 md:p-7">
        <div className="mb-1 flex items-center justify-between pb-3">
          <p className="rounded-full bg-white px-3 py-1.5 type-mono frame">{name}</p>
          <p className="flex items-center gap-2 type-small text-body">
            <span className="size-2 animate-[pulse-dot_2.4s_ease-in-out_infinite] rounded-full bg-sky" />
            Filled by RS
          </p>
        </div>
        <dl className="flex flex-col gap-1">
          {fields.map(([field, value]) => (
            <div key={field} className="flex flex-col gap-1.5 pt-4 pb-3 edge-t">
              <dt className="type-mono text-body">{field}</dt>
              <dd className="type-strong">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

export default async function TeamPage({ params }) {
  const { audience, title, text, changes, template, color, quote, author } = await findTeam(params);
  const gap = "gap-8 md:gap-12";
  return (
    <>
      <PageHero
        label={audience}
        title={title}
        text={text}
        buttons={[
          { href: "/#start", text: "Start free" },
          { href: "/contact", text: "Talk to sales" },
        ]}
      />

      <Section id="content" className={gap}>
        <SectionHeader
          label="What changes"
          title="What changes when nobody has to type."
          text="Three shifts teams notice in the first few weeks. Hover or tap a card to open it."
        />
        <Reveal delay={0.07}>
          <PointSteps points={changes} />
        </Reveal>
      </Section>

      <Section filled className="gap-8 md:gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="lg:min-w-0 lg:flex-1">
          <SectionHeader
            label="Built-in template"
            title="Notes in the shape your team already uses."
            text="RS picks the template and fills each field from what was said. Edit once and every note follows."
            textWidth="max-w-107.5"
          />
        </div>
        <div className="lg:min-w-0 lg:flex-1">
          <NoteTemplate {...template} color={color} />
        </div>
      </Section>

      <Section className={gap}>
        <SectionHeader
          label="Do the math"
          title="See the hours your team gets back each week."
          text="Move the sliders to match your week. The numbers update as you drag."
          textWidth="max-w-130 md:max-w-100 lg:max-w-130"
        />
        <Reveal delay={0.07}>
          <TimeBack />
        </Reveal>
      </Section>

      <Section className={gap}>
        <Reveal
          as="figure"
          y={28}
          className="flex flex-col items-center gap-5 rounded-[28px] bg-coal px-6 py-8 text-center text-white md:gap-7 md:p-12 lg:p-16"
        >
          <Icon name="quote" className="text-blue" />
          <blockquote className="max-w-205 type-quote">{quote}</blockquote>
          <figcaption className="type-small text-sky">{author}</figcaption>
        </Reveal>
      </Section>

      <Section filled className={gap}>
        <SectionHeader
          label="Solutions"
          title="Built for every team that runs on meetings."
          text="Same recorder and same privacy. Pick another team to see how its notes are shaped."
        />
        <TeamCards />
      </Section>
    </>
  );
}
