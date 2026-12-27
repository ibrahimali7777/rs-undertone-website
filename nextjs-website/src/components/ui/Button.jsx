import DotHover from "./DotHover";
import PageLink from "./PageLink";

const looks = {
  primary: "bg-coal text-white shadow-[0_1px_2px_rgba(11,12,20,0.25),var(--shadow-button)]",
  secondary:
    "bg-white text-ink outline outline-line-strong shadow-[0_1px_2px_rgba(10,37,64,0.06),var(--shadow-button)] hover:outline-ink",
  glass: "bg-white/10 text-white outline outline-white/38 hover:bg-white/20 hover:outline-white/60",
};

/** Rounded button with moving dots on hover. With `href` it is a link, without it is a real button. */
export default function Button({ href, look = "secondary", wide = false, className = "", children, ...props }) {
  const Tag = href ? PageLink : "button";
  return (
    <Tag
      href={href}
      className={`relative flex h-12 items-center justify-center overflow-clip rounded-full px-6.5 -outline-offset-1 transition-[background-color,outline-color] duration-350 ease-out-soft ${wide ? "w-full" : "w-fit"} ${looks[look]} ${className}`}
      {...props}
    >
      <DotHover />
      <span data-label className="relative z-1 type-button whitespace-nowrap">
        {children}
      </span>
    </Tag>
  );
}
