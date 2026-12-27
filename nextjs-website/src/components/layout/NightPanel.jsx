import Reveal from "@/components/ui/Reveal";

/** Large dark blue box with a glow at the bottom. */
export default function NightPanel({ className = "", children }) {
  return (
    <Reveal
      y={28}
      className={`relative overflow-clip bg-[linear-gradient(#030a1f_0%,#0a1f4d_58%,#2459c9_135%)] ${className}`}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-65 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(125,184,255,0.45)_0%,rgba(36,89,201,0.25)_45%,rgba(36,89,201,0)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-0.5 bg-[linear-gradient(90deg,transparent,rgba(216,244,255,0.9)_30%,rgba(216,244,255,0.9)_70%,transparent)]"
        aria-hidden="true"
      />
      {children}
    </Reveal>
  );
}
