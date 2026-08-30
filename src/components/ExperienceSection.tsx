import { motion } from "framer-motion";
import { experience } from "../data/resume";

export default function ExperienceSection() {
  return (
    <section id="experience" className="px-5 md:px-10 py-6 md:py-8">
      <h2
        className="font-display text-2xl md:text-3xl tracking-wide mb-4"
        style={{ color: "var(--text)" }}
      >
        Currently Streaming
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative rounded-lg border overflow-hidden"
        style={{
          borderColor: "var(--border)",
          background: "var(--surface)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 85% 30%, rgba(214,48,60,0.2), transparent 60%)",
          }}
        />

        <div className="relative p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <a
              href="https://technothontiu.com/about"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold px-2 py-0.5 rounded transition-opacity hover:opacity-80 cursor-pointer"
              style={{
                background: "var(--accent)",
                color: "white",
              }}
            >
              {experience.status.toUpperCase()}
            </a>

            <span
              className="text-xs font-mono"
              style={{ color: "var(--text-faint)" }}
            >
              {experience.period}
            </span>
          </div>

          <h3
            className="font-display text-3xl md:text-4xl tracking-wide mb-2"
            style={{ color: "var(--text)" }}
          >
            {experience.title}
          </h3>

          <p
            className="text-sm font-medium mb-6"
            style={{ color: "var(--text-dim)" }}
          >
            {experience.org} · {experience.context}
          </p>

          <ul className="space-y-3 mb-6 max-w-2xl">
            {experience.points.map((pt, i) => (
              <li
                key={i}
                className="flex gap-3 leading-relaxed text-sm"
                style={{ color: "var(--text-dim)" }}
              >
                <span style={{ color: "var(--accent)" }}>›</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((t) => (
              <span
                key={t}
                className="text-xs font-mono px-2.5 py-1 rounded border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-dim)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}