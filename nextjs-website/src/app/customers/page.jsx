import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Icon from "@/components/ui/Icon";
import PatternField from "@/components/ui/PatternField";
import Reveal from "@/components/ui/Reveal";
import { results, stories, voices } from "@/data/customers";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Customers | How teams use RS for meeting notes",
  "Read how sales, recruiting and product teams use RS to capture every conversation without a bot, and what changed in their first month.",
);

/** Company with a moving pattern on the left, its story and two numbers on the right. */
function Story({ company, about, color, title, quote, name, role, numbers }) {
  return (
    <article className="flex flex-col overflow-clip rounded-3xl bg-page frame lg:flex-row">
      <div
        className="relative flex min-h-45 flex-col gap-2 p-6 md:min-h-50 md:p-8 lg:min-h-70 lg:w-90"
        style={{ background: `linear-gradient(140deg, #eaf4ff, ${color})` }}
      >
        <div className="absolute inset-x-0 bottom-0 h-[62%]">
          <PatternField color="#ffffff" highlight="#ffffff" fade="top" />
        </div>
        <p className="relative type-logo text-balance">{company}</p>
        <p className="relative type-mono text-balance">{about}</p>
      </div>
      <div className="flex flex-col gap-4 p-6 md:gap-5 md:p-9 lg:min-w-0 lg:flex-1">
        <h3 className="type-h3">{title}</h3>
        <blockquote className="type-lead text-balance text-body">“{quote}”</blockquote>
        <div className="flex items-center gap-3">
          <span
            className="flex size-10 items-center justify-center rounded-full bg-mist type-badge text-blue outline -outline-offset-1 outline-ice"
            aria-hidden="true"
          >
            {name.split(" ").map((word) => word[0])}
          </span>
          <div>
            <p className="type-strong">{name}</p>
            <p className="type-small text-body">{role}</p>
          </div>
        </div>
        <dl className="flex flex-col gap-3 pt-1 md:flex-row">
          {numbers.map(([value, text]) => (
            <div
              key={text}
              className="flex flex-col gap-1 rounded-[14px] bg-white px-5 py-4.5 frame md:min-w-0 md:flex-1"
            >
              <dd className="type-stat">{value}</dd>
              <dt className="type-small text-balance text-body">{text}</dt>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export default function CustomersPage() {
  const gap = "gap-8 md:gap-12";
  return (
    <>
      <PageHero
        label="Customers"
        title="Teams that stopped typing in meetings."
        text="A few of the teams using RS, and what changed for them in the first months."
        textClass="max-w-145 type-lead text-balance"
        buttons={[
          { href: "/#start", text: "Start free" },
          { href: "/contact", text: "Talk to us" },
        ]}
      />

      <Section id="content">
        <div className="grid auto-rows-fr gap-5 md:grid-cols-3">
          {results.map(({ value, text }, i) => (
            <Reveal
              key={value}
              y={28}
              delay={i * 0.09}
              className="flex flex-col gap-2 rounded-[20px] bg-white p-6 frame lg:p-8"
            >
              <p className="type-stat">{value}</p>
              <p className="type-body text-balance text-body">{text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section filled className={gap}>
        <SectionHeader
          label="Stories"
          title="What changed for them, in their own numbers."
          text="Three teams, three kinds of meetings. Each one shared the results from its first months."
        />
        <div className="flex flex-col gap-5">
          {stories.map((story, i) => (
            <Reveal key={story.company} y={28} delay={0.07 + i * 0.07}>
              <Story {...story} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className={gap}>
        <SectionHeader
          label="In their words"
          title="What people tell us once the typing stops."
          text="Short notes from the people who use RS every day, in their own words."
        />
        <div className="grid auto-rows-fr gap-5 lg:grid-cols-3">
          {voices.map(({ quote, author }, i) => (
            <Reveal
              as="figure"
              key={author}
              y={28}
              delay={0.07 + i * 0.09}
              className="flex flex-col justify-between rounded-[20px] bg-white p-7 frame"
            >
              <Icon name="quote" size={22} className="text-blue" />
              <blockquote className="type-lead text-balance">{quote}</blockquote>
              <figcaption className="type-small text-body">{author}</figcaption>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
