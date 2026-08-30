import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function PageIntro({ index, label }: { index: string; label: string }) {
  return (
    <div className="px-5 md:px-10 pt-28 pb-2 relative z-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-mono mb-5 transition-colors focus-ring hover:opacity-80"
        style={{ color: "var(--text-faint)" }}
      >
        <ArrowLeft size={13} /> HOME
      </Link>
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono tracking-[0.25em]" style={{ color: "var(--accent)" }}>
          {index}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-px flex-1 max-w-[100px] origin-left"
          style={{ background: "linear-gradient(90deg, var(--accent), transparent)" }}
        />
        <span className="text-xs font-mono tracking-[0.2em]" style={{ color: "var(--text-faint)" }}>
          {label}
        </span>
      </div>
    </div>
  );
}
