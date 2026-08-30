import Row from "./Row";
import TechStackMarquee from "./TechStackMarquee";
import { CodingProfileCard } from "./Cards";
import { codingProfiles, coursework } from "../data/resume";

export default function SkillsSection() {
  return (
    <div id="skills">
      <TechStackMarquee />

      <Row title="Coding Profiles">
        {codingProfiles.map((p) => (
          <CodingProfileCard
            key={p.platform}
            platform={p.platform}
            username={p.username}
            solved={p.solved}
            breakdown={p.breakdown}
          />
        ))}
      </Row>

      <div className="px-5 md:px-10 pb-6">
        <h3 className="font-display text-xl tracking-wide mb-3" style={{ color: "var(--text-dim)" }}>
          RELEVANT COURSEWORK
        </h3>
        <div className="flex flex-wrap gap-2">
          {coursework.map((c) => (
            <span
              key={c}
              className="text-xs font-mono px-3 py-1.5 rounded border"
              style={{ borderColor: "var(--border)", color: "var(--text-dim)" }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}