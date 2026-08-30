import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Boxes, Briefcase, FolderGit2, GraduationCap, Send } from "lucide-react";

const items = [
  { to: "/skills", index: "01", label: "Skills & Tools", blurb: "Languages, frameworks, coding profiles", icon: Boxes },
  { to: "/experience", index: "02", label: "Experience", blurb: "What I've been building lately", icon: Briefcase },
  { to: "/projects", index: "03", label: "Projects", blurb: "Featured work & achievements", icon: FolderGit2 },
  { to: "/education", index: "04", label: "Education", blurb: "Degree, coursework, CGPA", icon: GraduationCap },
  { to: "/contact", index: "05", label: "Contact", blurb: "Reach out or grab the resume", icon: Send },
];

export default function SectionNavGrid() {
  return (
    <section className="px-5 md:px-10 py-16 md:py-24">
      <h2 className="font-display text-2xl md:text-3xl tracking-wide mb-8" style={{ color: "var(--text)" }}>
        Explore
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {items.map((item, i) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ rotateX: -6, rotateY: 6, scale: 1.03, y: -4 }}
            style={{ transformPerspective: 800 }}
            className="glow-border"
          >
            <Link
              to={item.to}
              className="block h-full rounded-lg border p-6 focus-ring"
              style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
              <div className="flex items-start justify-between mb-6">
                <div
                  className="w-11 h-11 rounded flex items-center justify-center"
                  style={{ background: "rgba(214,48,60,0.18)", color: "var(--accent)" }}
                >
                  <item.icon size={20} />
                </div>
                <span className="text-[11px] font-mono" style={{ color: "var(--text-faint)" }}>
                  {item.index}
                </span>
              </div>
              <h3 className="font-display text-xl tracking-wide mb-1.5" style={{ color: "var(--text)" }}>
                {item.label}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                {item.blurb}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
