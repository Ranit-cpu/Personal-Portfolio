import { useMemo } from "react";
import { skills } from "../data/resume";

function useAllSkills() {
  return useMemo(() => {
    const set = new Set<string>();
    Object.values(skills).forEach((arr) => arr.forEach((s) => set.add(s)));
    return Array.from(set);
  }, []);
}

function MarqueeRow({
  items,
  direction,
  duration,
  variant,
}: {
  items: string[];
  direction: "left" | "right";
  duration: number;
  variant: "primary" | "secondary";
}) {
  const track = [...items, ...items];

  return (
    <div className="relative overflow-hidden">
      <div
        className={`marquee-track flex gap-3 w-max ${direction === "left" ? "marquee-left" : "marquee-right"}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {track.map((s, i) => (
          <span
            key={`${s}-${i}`}
            className="shrink-0 font-mono text-xs md:text-sm tracking-wide px-4 py-2 rounded-full border whitespace-nowrap"
            style={
              variant === "primary"
                ? { borderColor: "var(--accent)", color: "var(--text)", background: "rgba(214,48,60,0.08)" }
                : { borderColor: "var(--border)", color: "var(--text-faint)", background: "transparent" }
            }
          >
            {variant === "primary" ? "▹ " : "· "}
            {s}
          </span>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 w-14 md:w-24 row-fade-right pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-14 md:w-24 row-fade-left pointer-events-none" />
    </div>
  );
}

export default function SkillsMarquee() {
  const all = useAllSkills();
  const mid = Math.ceil(all.length / 2);
  const rowA = all.slice(0, mid);
  const rowB = all.slice(mid);

  return (
    <section className="relative py-6 md:py-8">
      <h2
        className="font-display text-2xl md:text-3xl tracking-wide mb-5 px-5 md:px-10"
        style={{ color: "var(--text)" }}
      >
        Full Stack Scan
      </h2>

      <div className="relative px-5 md:px-10" style={{ perspective: 800 }}>
        <div className="absolute left-5 right-5 md:left-10 md:right-10 top-1/2 -translate-y-1/2 h-px scan-beam pointer-events-none" />
        <div className="flex flex-col gap-3 md:gap-4" style={{ transformStyle: "preserve-3d" }}>
          <div style={{ transform: "rotateX(6deg)", transformOrigin: "center" }}>
            <MarqueeRow items={rowA} direction="left" duration={28} variant="primary" />
          </div>
          <div style={{ transform: "rotateX(-6deg)", transformOrigin: "center", opacity: 0.8 }}>
            <MarqueeRow items={rowB} direction="right" duration={24} variant="secondary" />
          </div>
        </div>
      </div>
    </section>
  );
}