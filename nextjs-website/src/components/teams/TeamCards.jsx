import PageLink from "@/components/ui/PageLink";
import Reveal from "@/components/ui/Reveal";
import { teams } from "@/data/teams";
import TeamPicture from "./TeamPicture";

/** One card per team. Each card opens the page of that team. */
export default function TeamCards() {
  return (
    <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
      {teams.map(({ slug, picture, color, audience, name, text }) => (
        <Reveal
          key={slug}
          as={PageLink}
          href={`/solutions/${slug}`}
          className="group flex min-w-0 flex-col overflow-clip rounded-3xl bg-white p-3 frame transition-[translate] duration-350 ease-out-soft md:hover:-translate-y-1"
        >
          <span className="flex items-center justify-between rounded-[14px] bg-[linear-gradient(135deg,#eaf4ff,#d8f4ff)] p-5">
            <TeamPicture name={picture} />
            <span className="flex items-center gap-2 rounded-full bg-white/88 px-3 py-1.5 type-mono whitespace-nowrap">
              <span className="size-2 rounded-full" style={{ background: color }} />
              {audience}
            </span>
          </span>
          <h3 className="px-4 pt-5.5 type-h3">{name}</h3>
          <p className="px-4 pt-2 type-body text-body">{text}</p>
          <span className="mx-4 mt-5.5 mb-4 w-fit rounded-full bg-ink px-4.5 py-2.5 type-button text-white">
            See how it works
          </span>
        </Reveal>
      ))}
    </div>
  );
}
