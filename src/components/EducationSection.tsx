import { GraduationCap } from "lucide-react";
import { education } from "../data/resume";

export default function EducationSection() {
  return (
    <section id="education" className="px-5 md:px-10 py-6 md:py-8">
      <h2 className="font-display text-2xl md:text-3xl tracking-wide mb-4" style={{ color: "var(--text)" }}>
        Education
      </h2>
      <div
        className="rounded-lg border p-6 md:p-8 flex flex-col sm:flex-row sm:items-center gap-6"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div
          className="w-14 h-14 rounded flex items-center justify-center shrink-0"
          style={{ background: "rgba(214,48,60,0.18)", color: "var(--accent)" }}
        >
          <GraduationCap size={26} />
        </div>
        <div>
          <h3 className="font-display text-xl md:text-2xl tracking-wide" style={{ color: "var(--text)" }}>
            {education.degree}
          </h3>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            {education.institution}
          </p>
          <p className="text-xs font-mono mt-2" style={{ color: "var(--text-faint)" }}>
            {education.period} · CGPA {education.cgpa}
          </p>
        </div>
      </div>
    </section>
  );
}
