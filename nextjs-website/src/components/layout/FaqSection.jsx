import Question from "@/components/ui/Question";
import Reveal from "@/components/ui/Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

/** List of questions. Each question works on its own; the first one starts open. */
export function QuestionList({ questions, delay = 0.07 }) {
  return (
    <div className="flex w-full flex-col gap-3">
      {questions.map((item, i) => (
        <Reveal key={item.question} delay={delay + i * 0.07}>
          <Question {...item} startOpen={i === 0} />
        </Reveal>
      ))}
    </div>
  );
}

/** Section with a centred title and a list of questions. */
export default function FaqSection({ label, title, text, questions, filled, className, width = "max-w-190" }) {
  return (
    <Section filled={filled} className={className}>
      <SectionHeader label={label} title={title} text={text} align="center" />
      <div className={`mx-auto w-full ${width}`}>
        <QuestionList questions={questions} />
      </div>
    </Section>
  );
}
