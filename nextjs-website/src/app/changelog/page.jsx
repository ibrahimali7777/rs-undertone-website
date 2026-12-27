import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import CheckList from "@/components/ui/CheckList";
import Reveal from "@/components/ui/Reveal";
import { releases } from "@/data/changelog";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "RS Changelog | New features, improvements and fixes",
  "Every RS release in one place. See new features, improvements and fixes, each with its version and date, and the newest update first.",
);

/** Version and date, a dot on the line, and a card with the changes. */
function Release({ version, date, kind, title, text, points }) {
  return (
    <Reveal as="li" className="flex flex-col gap-3 md:flex-row md:gap-5 lg:gap-7">
      <div className="flex items-center gap-2.5 md:w-30 md:shrink-0 md:flex-col md:items-start md:gap-1 md:pt-7.5 lg:w-45">
        <p className="type-strong">{version}</p>
        <p className="type-small whitespace-nowrap text-muted">{date}</p>
      </div>
      <div className="hidden w-3.5 shrink-0 flex-col items-center gap-1.5 md:flex" aria-hidden="true">
        <span className="h-7.5 w-px bg-line" />
        <span className="size-3.5 rounded-full bg-blue outline-4 -outline-offset-4 outline-ice" />
        <span className="w-px flex-1 bg-line" />
      </div>
      <div className="pb-6 md:min-w-0 md:flex-1">
        <div className="flex flex-col gap-5 rounded-3xl bg-white px-5 pt-5.5 pb-6 frame transition-[translate] duration-350 ease-out-soft md:px-6 md:pt-6 md:pb-7 lg:flex-row lg:items-start lg:gap-10 lg:px-8 lg:pt-7 lg:pb-8 lg:hover:-translate-y-1">
          <div className="flex flex-col gap-3.5 lg:min-w-0 lg:flex-1">
            <p className="flex w-fit items-center gap-2 rounded-full bg-mist py-1.5 pr-3 pl-2.5 type-badge text-blue outline -outline-offset-1 outline-ice">
              <span className="size-1.5 rounded-full bg-blue" />
              {kind}
            </p>
            <h2 className="type-h3">{title}</h2>
            <p className="type-body text-body">{text}</p>
          </div>
          <div className="rounded-2xl bg-page p-4.5 lg:w-90 lg:p-5">
            <CheckList items={points} className="gap-3 text-wrap" />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        label="Changelog"
        title="Every update to RS, in one place."
        text="New features, improvements and fixes, each with its date. The newest release is at the top."
      />
      <Section id="content" space="pt-10 pb-14 md:pt-14 md:pb-20 lg:pt-18 lg:pb-24">
        <ol>
          {releases.map((release) => (
            <Release key={release.version} {...release} />
          ))}
        </ol>
      </Section>
    </>
  );
}
