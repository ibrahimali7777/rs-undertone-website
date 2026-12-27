import Reveal from "@/components/ui/Reveal";
import PageHero from "./PageHero";
import Section from "./Section";

/** Page with a title and short parts of text: privacy policy and terms. */
export default function LegalPage({ title, parts }) {
  return (
    <>
      <PageHero
        align="left"
        width="max-w-180"
        bottom=""
        label="Legal"
        title={title}
        text="Last updated 25 November 2026. This is sample text for the template. Replace it with your own."
        textClass="type-body text-balance"
      />
      <Section id="content" space="first" width="max-w-180" className="gap-9 md:gap-10">
        {parts.map((part, i) => (
          <div key={part.title} className="flex flex-col gap-3">
            <Reveal as="h2" y={18} delay={Math.min(i, 5) * 0.07} className="type-h3">
              {part.title}
            </Reveal>
            <Reveal as="p" y={18} delay={0.07 + Math.min(i, 5) * 0.07} className="type-lead text-body">
              {part.text}
            </Reveal>
          </div>
        ))}
      </Section>
    </>
  );
}
