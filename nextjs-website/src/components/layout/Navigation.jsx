"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import PageLink from "@/components/ui/PageLink";
import { menuLinks } from "@/data/navigation";

/** True once the first section below the blue page top (id="content") is well on screen. */
function usePastHero(pathname) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const check = () => {
      const content = document.getElementById("content");
      setPast(Boolean(content) && content.getBoundingClientRect().top <= window.innerHeight / 4);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);
  return past;
}

/** Floating menu: see-through on the blue page top, white further down. Phones get a menu button. */
export default function Navigation() {
  const pathname = usePathname();
  const pastHero = usePastHero(pathname);
  const [open, setOpen] = useState(false);
  const light = pastHero || open;
  const linkColor = light
    ? "text-body hover:text-ink aria-[current=page]:text-ink"
    : "text-frost hover:text-white aria-[current=page]:text-white";
  const link = `type-button whitespace-nowrap transition-colors duration-200 ${linkColor}`;
  const bar = `absolute left-px h-0.5 w-5 rounded-xs transition duration-350 ease-out-soft ${light ? "bg-ink" : "bg-white"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-10 px-3 pt-2.5 md:px-6 md:pt-3.5">
      <nav aria-label="Main">
        <div
          className={`mx-auto flex h-14.5 max-w-272 items-center justify-between rounded-full pr-1.75 pl-5 shadow-soft outline -outline-offset-1 backdrop-blur-[18px] transition-colors duration-350 ease-out-soft md:h-15.5 md:pl-6 ${light ? "bg-white/88 text-ink outline-transparent" : "bg-white/10 text-white outline-white/20"}`}
        >
          <PageLink href="/" aria-label="RS home page" onClick={() => setOpen(false)}>
            <Logo />
          </PageLink>

          <div className="hidden items-center gap-7 md:flex">
            {menuLinks.map(({ href, text }) => (
              <PageLink key={href} href={href} className={link} aria-current={pathname === href ? "page" : undefined}>
                {text}
              </PageLink>
            ))}
          </div>
          <div className="hidden items-center gap-5 md:flex">
            <PageLink href="/#start" className={link}>
              Log in
            </PageLink>
            <Button href="/#start">Start free</Button>
          </div>

          <button
            type="button"
            className={`flex size-11 items-center justify-center rounded-full transition-colors duration-350 md:hidden ${light ? "bg-panel" : "bg-white/16"}`}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen(!open)}
          >
            <span className="relative size-5.5">
              <span className={`${bar} ${open ? "top-2.5 rotate-45" : "top-1.5"}`} />
              <span className={`${bar} ${open ? "top-2.5 -rotate-45" : "top-3.5"}`} />
            </span>
          </button>
        </div>

        <div
          id="phone-menu"
          inert={!open}
          className={`absolute inset-x-3 top-16 flex origin-top flex-col gap-1 rounded-[28px] bg-white/94 px-5 pt-2.5 pb-5 frame backdrop-blur-[18px] transition md:hidden ${open ? "duration-500 ease-out-soft" : "-translate-y-3 scale-96 opacity-0 duration-320"}`}
        >
          {[...menuLinks, { href: "/#start", text: "Start free" }].map(({ href, text }, i) => {
            const last = i === menuLinks.length;
            return (
              <div
                key={text}
                className={`transition duration-500 ease-out-soft ${open ? "" : "translate-y-2.5 opacity-0"}`}
                style={{ transitionDelay: open ? `${0.08 + i * 0.045}s` : "0s" }}
              >
                {last ? (
                  <Button href={href} look="primary" wide onClick={() => setOpen(false)}>
                    {text}
                  </Button>
                ) : (
                  <PageLink
                    href={href}
                    className="flex h-12 items-center border-b border-line type-strong text-body aria-[current=page]:text-ink"
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {text}
                  </PageLink>
                )}
              </div>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
