import IconTile from "@/components/ui/IconTile";
import Reveal from "@/components/ui/Reveal";

/** White cards with an icon, a title and a text. Three in a row on large screens. */
export default function CardGrid({ cards }) {
  return (
    <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
      {cards.map(({ icon, title, text }, i) => (
        <Reveal
          key={title}
          y={28}
          delay={0.07 + (i % 3) * 0.09}
          className="flex flex-col gap-4 rounded-[20px] bg-white px-5.5 py-6 frame md:p-7"
        >
          <IconTile icon={icon} raised />
          <div className="flex flex-col gap-2">
            <h3 className="type-h4">{title}</h3>
            <p className="type-body text-balance text-body">{text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
