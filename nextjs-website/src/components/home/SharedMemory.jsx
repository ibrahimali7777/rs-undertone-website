import NightPanel from "@/components/layout/NightPanel";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/layout/SectionHeader";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { memoryPoints } from "@/data/home";

export default function SharedMemory() {
  return (
    <Section id="memory" space="large">
      <NightPanel className="flex flex-col gap-10 rounded-3xl px-6 py-10 md:gap-12 md:rounded-[28px] md:px-10 md:py-14 lg:gap-14 lg:px-16 lg:py-18">
        <div className="relative">
          <SectionHeader
            dark
            delay={0.14}
            label="Shared memory"
            title="One shared memory for your team and AI agents."
            text="Meetings become data everyone can rely on. People search it, and agents work from the same source of truth."
          />
        </div>
        <div className="relative grid gap-7 md:grid-cols-3 md:gap-6 lg:gap-4">
          {memoryPoints.map(({ icon, title, text }, i) => (
            <Reveal
              key={title}
              y={28}
              delay={0.21 + i * 0.09}
              className="flex flex-col gap-3.5 rounded-[20px] bg-white/5 p-6 outline -outline-offset-1 outline-line-dark backdrop-blur-[8px] lg:outline-white/30"
            >
              <Icon name={icon} size={24} className="text-cyan" />
              <div className="flex flex-col gap-1.5">
                <h3 className="type-h4 text-white">{title}</h3>
                <p className="type-body text-faint">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </NightPanel>
    </Section>
  );
}
