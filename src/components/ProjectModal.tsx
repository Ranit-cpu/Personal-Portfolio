import { AnimatePresence, motion } from "framer-motion";
import { X, Github, ThumbsUp } from "lucide-react";
import type { projects as projectsType } from "../data/resume";

type Project = (typeof projectsType)[number];

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.8)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full rounded-lg overflow-hidden max-h-[88vh] overflow-y-auto"
            style={{ background: "var(--bg-elevated)" }}
          >
            <div
              className="h-48 md:h-56 relative flex items-center justify-center px-6"
              style={{ background: "linear-gradient(135deg, rgba(214,48,60,0.35), rgba(10,10,12,0.95))" }}
            >
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 40%, var(--bg-elevated) 100%)" }}
              />
              <span className="relative font-mono text-sm md:text-base text-center" style={{ color: "var(--text-dim)" }}>
                {project.flow.join("  →  ")}
              </span>
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center focus-ring"
                style={{ background: "rgba(0,0,0,0.6)", color: "white" }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <h2 className="font-display text-3xl tracking-wide mb-3" style={{ color: "var(--text)" }}>
                {project.name}
              </h2>

              <div className="flex items-center gap-3 mb-5">
                <span className="text-sm font-bold" style={{ color: "#4ADE80" }}>
                  {90 + project.technologies.length}% Match
                </span>
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ border: "1px solid var(--border)", color: "var(--text-dim)" }}
                >
                  <ThumbsUp size={12} />
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded border"
                    style={{ borderColor: "var(--border)", color: "var(--text-dim)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ul className="space-y-3 mb-7">
                {project.points.map((pt, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-sm" style={{ color: "var(--text-dim)" }}>
                    <span style={{ color: "var(--accent)" }}>›</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold px-5 py-2.5 rounded transition-colors focus-ring"
                style={{ background: "var(--text)", color: "var(--bg)" }}
              >
                <Github size={16} /> View on GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
