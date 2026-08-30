import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { skillIcons } from "../data/skillIcons";
import { skillDetails } from "../data/skillDetails";

export default function SkillModal({
  category,
  items,
  onClose,
}: {
  category: string | null;
  items: string[];
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {category && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.8)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.92, rotateX: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-lg overflow-hidden max-h-[80vh] flex flex-col border"
            style={{ background: "var(--bg-elevated)", borderColor: "var(--border)", transformPerspective: 1000 }}
          >
            <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

            <div
              className="relative px-6 py-5 flex items-center justify-between border-b"
              style={{
                borderColor: "var(--border)",
                background: "linear-gradient(135deg, rgba(214,48,60,0.18), transparent)",
              }}
            >
              <div>
                <span className="text-[11px] font-mono tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                  DOMAIN
                </span>
                <h2 className="font-display text-3xl tracking-wide" style={{ color: "var(--text)" }}>
                  {category}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full flex items-center justify-center focus-ring shrink-0"
                style={{ background: "rgba(0,0,0,0.5)", color: "white" }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative overflow-y-auto px-6 py-5 flex flex-col gap-4">
              {items.map((s) => {
                const Icon = skillIcons[s];
                return (
                  <div key={s} className="flex gap-3.5 items-start">
                    <div
                      className="w-9 h-9 rounded flex items-center justify-center shrink-0"
                      style={{ background: "rgba(255,255,255,0.06)", color: "var(--accent)" }}
                    >
                      {Icon ? <Icon size={17} /> : <span className="font-mono text-xs">{s.slice(0, 2)}</span>}
                    </div>
                    <div>
                      <h3 className="font-mono text-sm mb-0.5" style={{ color: "var(--text)" }}>
                        {s}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
                        {skillDetails[s] ?? "Part of the toolkit used across projects in this domain."}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}