import ContactForm from "@/components/contact/ContactForm";
import ContactPicture from "@/components/contact/ContactPicture";
import FaqSection from "@/components/layout/FaqSection";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import Reveal from "@/components/ui/Reveal";
import { contactQuestions, contacts } from "@/data/contact";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Contact RS | Talk to sales, support or press",
  "Questions about plans, security or a team rollout? Send the RS team a message, or email sales, support or press directly from this page.",
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Tell us what your meetings look like."
        text="Ask about a plan for your team, a demo or anything else. A person replies within one working day."
      />

      <Section id="content" space="first" className="gap-6 md:flex-row md:items-start">
        <Reveal
          y={28}
          className="flex flex-col gap-6 rounded-[20px] bg-white px-5.5 py-6 shadow-soft frame md:min-w-0 md:flex-1 md:p-9"
        >
          <h2 className="type-h3">Send us a message</h2>
          <ContactForm />
          <p className="type-small text-balance text-body">We only use your details to reply to this message.</p>
        </Reveal>
        <Reveal delay={0.09} className="flex flex-col gap-px overflow-clip rounded-3xl bg-line frame md:w-70 lg:w-95">
          {contacts.map(({ picture, title, text, email }, i) => (
            <Reveal
              key={title}
              as="a"
              href={`mailto:${email}`}
              y={0}
              delay={0.21 + i * 0.1}
              className="flex flex-col gap-3 bg-white px-5.5 py-6 md:p-7"
            >
              <ContactPicture name={picture} />
              <h3 className="type-h4">{title}</h3>
              <p className="type-body text-balance text-body">{text}</p>
              <p className="type-strong">{email}</p>
            </Reveal>
          ))}
        </Reveal>
      </Section>

      <FaqSection
        filled
        width="max-w-200"
        label="Before you write"
        title="Quick answers, in case they save you a message."
        text="Most questions fit one of these four. If yours does not, the form above is the place."
        questions={contactQuestions}
      />
    </>
  );
}
