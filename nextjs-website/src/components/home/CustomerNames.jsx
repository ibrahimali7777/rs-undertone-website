import { GridLines } from "@/components/layout/Section";
import Reveal from "@/components/ui/Reveal";
import { customers } from "@/data/home";

/** Company names that glide from right to left without an end. */
export default function CustomerNames() {
  return (
    <section id="content" className="relative px-2.5 pt-10 md:px-4">
      <GridLines />
      <Reveal as="p" y={18} className="relative text-center type-small text-balance text-muted">
        Trusted by teams from first hire to full enterprise
      </Reveal>
      <div className="relative mx-auto mt-7 flex h-19 max-w-292 items-center overflow-clip mask-[linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)] edge-t lg:h-22">
        {/* The list stands here four times. After half of it has passed, the animation starts again unseen. */}
        <div className="-ml-18 flex w-max animate-marquee [--marquee-time:44s] md:[--marquee-time:48s] lg:[--marquee-time:50s]">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} className="flex" aria-hidden={copy > 0}>
              {customers.map((name) => (
                <li key={name} className="mr-12 type-logo whitespace-nowrap text-muted md:mr-16 lg:mr-18">
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
