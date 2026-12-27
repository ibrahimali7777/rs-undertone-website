import Section from "@/components/layout/Section";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { captureTypes } from "@/data/home";

/** Six kinds of meetings in a grid with thin lines. */
export default function CaptureTypes() {
  return (
    <Section space="" sides="px-2.5 md:px-4" width="max-w-292" className="md:grid md:grid-cols-3">
      {captureTypes.map(({ icon, title, text }, i) => {
        const column = i % 3;
        const lines = `${i > 2 ? "edge-t" : i > 0 ? "max-md:edge-t" : ""} ${column ? "md:edge-l" : ""}`;
        const delay = column * 0.09;
        return (
          <div
            key={title}
            className={`flex items-center gap-4 p-5 md:flex-col md:items-start md:gap-3 md:py-6 lg:flex-row lg:items-center lg:gap-4 lg:px-8 lg:py-7 ${lines}`}
          >
            <Reveal
              y={28}
              delay={delay}
              className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white frame shadow-[0_6px_14px_-8px_rgba(36,89,201,0.7)]"
            >
              <Icon name={icon} size={22} />
            </Reveal>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <Reveal as="h3" y={18} delay={delay + 0.09} className="type-h4">
                {title}
              </Reveal>
              <Reveal as="p" y={18} delay={delay + 0.16} className="type-small text-balance text-body">
                {text}
              </Reveal>
            </div>
          </div>
        );
      })}
    </Section>
  );
}
