import Icon from "@/components/ui/Icon";
import Img from "@/components/ui/Img";
import Label from "@/components/ui/Label";
import PageLink from "@/components/ui/PageLink";
import Reveal from "@/components/ui/Reveal";

/** `card`: around everything · `photo`: size of the picture · `copy`: text next to or below it. */
const looks = {
  // picture and text side by side
  large: {
    card: "rounded-3xl md:flex-row md:items-center md:gap-0 md:p-3.5",
    photo: "h-55 rounded-[14px] md:h-85 md:flex-[1.1] lg:h-105",
    sizes: "(min-width: 1200px) 590px, (min-width: 810px) 50vw, 92vw",
    copy: "gap-3 md:min-w-0 md:flex-1 md:gap-4 md:py-6 md:pr-6 md:pl-8 lg:py-8 lg:pr-11 lg:pl-12",
    title: "type-h2",
  },
  // two in a row
  medium: {
    card: "rounded-[20px] md:px-3.5 md:pt-3.5 md:pb-6",
    photo: "h-50 rounded-[20px] md:h-55 lg:h-75",
    sizes: "(min-width: 1200px) 530px, (min-width: 810px) 45vw, 92vw",
    copy: "gap-2.5",
    title: "type-h3",
  },
  // three in a row, or a list on tablets
  small: {
    card: "rounded-[20px] md:flex-row md:items-center md:gap-3 md:p-3.5 lg:flex-col lg:items-stretch lg:gap-4.5 lg:pb-6",
    photo: "h-50 rounded-[20px] md:h-42.5 md:w-65 lg:h-50 lg:w-full",
    sizes: "(min-width: 1200px) 340px, (min-width: 810px) 260px, 92vw",
    copy: "gap-2.5 md:min-w-0 md:flex-1 lg:flex-none",
    title: "type-h4",
  },
};

/** Card that opens a blog post. */
export default function PostCard({ post, size = "medium" }) {
  const { slug, category, date, title, text, image, imageText } = post;
  const look = looks[size];
  const large = size === "large";
  return (
    <Reveal
      as={PageLink}
      href={`/blog/${slug}`}
      className={`flex flex-col gap-4.5 bg-white px-3 pt-3 pb-5.5 frame ${look.card}`}
    >
      <Img
        src={`/images/${image}`}
        alt={imageText}
        sizes={look.sizes}
        priority={large}
        className={`w-full min-w-0 shrink-0 object-cover ${look.photo}`}
      />
      <div className={`flex flex-col px-2.5 ${look.copy}`}>
        {large && <Label>Latest post</Label>}
        <p className="flex items-center gap-2.5 whitespace-nowrap">
          <span className="type-mono">{category}</span>
          <span className="type-small text-body">{date}</span>
        </p>
        <h2 className={look.title}>{title}</h2>
        <p className={`text-body ${large ? "type-lead" : "type-body"}`}>{text}</p>
        {large && (
          <p className="flex items-center gap-2 pt-2 type-strong text-blue">
            Read the post
            <Icon name="arrowRight" size={18} />
          </p>
        )}
      </div>
    </Reveal>
  );
}
