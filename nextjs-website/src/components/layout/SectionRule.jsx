import FlowLine from "@/components/ui/FlowLine";

/** Thin line between two sections, with a small square at both ends. */
export default function SectionRule() {
  const mark = "absolute -top-0.75 size-1.75 rounded-xs bg-white outline -outline-offset-1 outline-line-strong";
  return (
    <div className="w-full px-2.5 md:px-4" aria-hidden="true">
      <div className="relative mx-auto h-px w-full max-w-292 bg-line">
        <FlowLine />
        <span className={`${mark} -left-0.75`} />
        <span className={`${mark} -right-0.75`} />
      </div>
    </div>
  );
}
