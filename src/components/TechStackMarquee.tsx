import { useState } from "react";
import { SkillCard } from "./Cards";
import SkillModal from "./SkillModal";
import { skills } from "../data/resume";

export default function TechStackMarquee() {
  const entries = Object.entries(skills);
  const track = [...entries, ...entries];
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="relative py-6 md:py-8">
      <h2
        className="font-display text-2xl md:text-3xl tracking-wide mb-5 px-5 md:px-10"
        style={{ color: "var(--text)" }}
      >
        Tech Stack
      </h2>

      <div className="relative px-5 md:px-10">
        <div className="relative py-4" style={{ overflowX: "hidden", overflowY: "visible" }}>
          <div
            className="marquee-track marquee-left flex gap-4 w-max"
            style={{
              animationDuration: "40s",
              animationPlayState: selected ? "paused" : "running",
            }}
          >
            {track.map(([title, items], i) => (
              <SkillCard key={`${title}-${i}`} title={title} items={items} onOpen={() => setSelected(title)} />
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-14 md:w-24 row-fade-left pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-14 md:w-24 row-fade-right pointer-events-none" />
        </div>
      </div>

      <SkillModal
        category={selected}
        items={selected ? skills[selected as keyof typeof skills] : []}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}