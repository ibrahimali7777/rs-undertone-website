import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import MiniDemo from "@/components/ui/MiniDemo";
import Reveal from "@/components/ui/Reveal";
import { productPoints } from "@/data/home";

/** Three features, each with a small moving demo. */
export default function Product() {
  return (
    <Section id="product" space="large" className="gap-10 md:gap-14">
      <SectionHeader
        label="The product"
        title="Stay in the conversation. We’ll keep the notes."
        text="Three things happen on every call, without you touching a thing or anyone seeing a bot in the room."
      />
      <div className="grid gap-10 md:grid-cols-3 md:gap-4 lg:gap-5">
        {productPoints.map(({ demo, title, text }, i) => (
          <div key={demo} className="flex min-w-0 flex-col gap-6">
            <Reveal delay={0.07 + i * 0.09} className="h-70">
              <MiniDemo mode={demo} />
            </Reveal>
            <div className="flex flex-col gap-2 px-1">
              <Reveal as="h3" y={18} delay={0.14 + i * 0.09} className="type-h3">
                {title}
              </Reveal>
              <Reveal as="p" y={18} delay={0.21 + i * 0.09} className="type-body text-body">
                {text}
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
