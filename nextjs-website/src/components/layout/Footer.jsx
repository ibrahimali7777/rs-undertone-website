import Button from "@/components/ui/Button";
import Label from "@/components/ui/Label";
import Logo from "@/components/ui/Logo";
import PageLink from "@/components/ui/PageLink";
import Reveal from "@/components/ui/Reveal";
import SoundField from "@/components/ui/SoundField";
import { footerColumns, legalLinks } from "@/data/navigation";
import SectionRule from "./SectionRule";

function CallToAction() {
  return (
    <div className="px-5 pt-42 pb-18 md:px-8 md:pt-46 md:pb-22 lg:pt-52 lg:pb-28">
      <div className="mx-auto flex max-w-190 flex-col items-center gap-6 text-center md:gap-7">
        <Reveal y={16} delay={0.05} duration={0.8}>
          <Label tone="glass">Get started</Label>
        </Reveal>
        <Reveal as="h2" delay={0.18} duration={0.8} className="w-full type-display text-white">
          Put every meeting on the record,{" "}
          <span className="font-serif font-normal tracking-[-0.02em] text-frost italic">quietly.</span>
        </Reveal>
        <Reveal
          as="p"
          y={20}
          delay={0.34}
          duration={0.8}
          className="w-full max-w-130 type-lead text-balance text-frost/90"
        >
          Your first five meetings are free. Install in two minutes and take notes on your very next call.
        </Reveal>
        <div className="flex gap-3">
          <Reveal y={16} delay={0.5} duration={0.8}>
            <Button href="/download">Start free</Button>
          </Reveal>
          <Reveal y={16} delay={0.6} duration={0.8}>
            <Button href="/#how" look="glass">
              See how it works
            </Button>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/** Bottom of every page: call to action, link lists and small print. */
export default function Footer() {
  const link = "block type-small whitespace-nowrap transition-colors duration-200 hover:text-white";
  return (
    <>
      <SectionRule />
      <footer
        id="start"
        className="relative overflow-clip bg-[linear-gradient(#d8f4ff_0%,#7db8ff_4%,#2459c9_18%,#0a1f4d_50%,#030a1f_100%)]"
      >
        <div aria-hidden="true">
          <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(55%_100%_at_50%_0%,rgba(216,244,255,0.8)_0%,rgba(125,184,255,0.35)_40%,rgba(125,184,255,0)_100%)]" />
          <div className="absolute inset-x-0 top-0 h-120 md:h-150">
            <SoundField flip className="inset-0" />
          </div>
          <div className="absolute inset-x-0 top-0 h-0.5 bg-[linear-gradient(90deg,transparent,#ffffff_28%,#ffffff_72%,transparent)]" />
        </div>

        <div className="relative">
          <CallToAction />
          <div className="px-5 pb-6 md:px-8 md:pb-7">
            <div className="mx-auto max-w-284">
              <div className="flex flex-wrap items-start gap-x-6 gap-y-10 py-11 md:gap-x-16 md:gap-y-12 md:py-14">
                <div className="flex w-full min-w-55 flex-col items-start gap-4 lg:w-auto lg:flex-1">
                  <PageLink href="/" className="text-white" aria-label="RS home page">
                    <Logo />
                  </PageLink>
                  <p className="max-w-65 type-small text-balance text-frost/80">
                    The quiet AI notetaker for online, in-person and phone meetings.
                  </p>
                </div>
                {footerColumns.map(({ title, links }) => (
                  <div key={title} className="flex w-37.5 flex-col gap-3 md:w-40">
                    <p className="type-badge text-frost/65">{title}</p>
                    {links.map(({ href, text }) => (
                      <PageLink key={href} href={href} className={`${link} text-white/90`}>
                        {text}
                      </PageLink>
                    ))}
                  </div>
                ))}
              </div>
              <div className="h-px bg-white/14" />
              <div className="flex flex-col gap-3 pt-6 md:flex-row md:items-center md:justify-between">
                <p className="type-small text-frost/60">© 2026 RS. All rights reserved.</p>
                <div className="flex gap-5">
                  {legalLinks.map(({ href, text }) => (
                    <PageLink key={href} href={href} className={`${link} text-frost/80`}>
                      {text}
                    </PageLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
