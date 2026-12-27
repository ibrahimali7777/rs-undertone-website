import { HeroBackground } from "@/components/layout/PageHero";
import Button from "@/components/ui/Button";
import Label from "@/components/ui/Label";
import Reveal from "@/components/ui/Reveal";
import SoundField from "@/components/ui/SoundField";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo("Page not found | RS", "We could not find this page.");

/** Shown for every address that does not exist. */
export default function NotFound() {
  return (
    <section className="relative flex min-h-130 flex-col items-center justify-center px-5 pt-24 pb-36 md:min-h-160 md:px-8 md:pt-50 md:pb-44">
      <HeroBackground>
        <SoundField className="inset-0" />
      </HeroBackground>
      <div className="relative flex max-w-155 flex-col items-center gap-6 text-center">
        <Reveal y={14} delay={0.08}>
          <Label tone="night">Error 404</Label>
        </Reveal>
        <Reveal as="h1" y={22} delay={0.18} duration={0.9} className="type-h1 text-white">
          This page went quiet.
        </Reveal>
        <Reveal as="p" y={16} delay={0.6} duration={0.8} className="max-w-120 type-lead text-balance text-frost">
          We could not find what you were looking for. Head back home and pick up the conversation there.
        </Reveal>
        <Reveal y={14} delay={0.78}>
          <Button href="/">Back to home</Button>
        </Reveal>
      </div>
    </section>
  );
}
