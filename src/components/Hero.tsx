import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, Info } from "lucide-react";
import { personal, skills } from "../data/resume";

const HeroScene = lazy(() => import("./HeroScene"));

const topTags = [...skills.Languages.slice(0, 2), ...skills.Backend.slice(0, 2), "React"];

export default function Hero() {
  return (
    <section id="home" className="relative h-[92vh] min-h-[620px] w-full overflow-hidden">
      {/* Ambient backdrop */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 75% 20%, rgba(214,48,60,0.28), transparent 60%), radial-gradient(ellipse 60% 60% at 20% 70%, rgba(80,20,25,0.25), transparent 60%), var(--bg)",
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, transparent 0px, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 3px)",
          }}
        />
        <div className="absolute inset-0 cyber-grid" />
      </div>

      {/* 3D scene */}
      <div className="absolute inset-0 md:right-[4%] md:left-auto md:w-[60%] opacity-90">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="absolute inset-0 hero-vignette" />
      <div className="absolute inset-0 scanline pointer-events-none" />

      <div className="relative h-full mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col justify-end pb-20 md:pb-28">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs tracking-[0.2em] mb-4"
          style={{ color: "var(--accent)" }}
        >
          NEW · AVAILABLE FOR GRADUATE ROLES
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-glow"
          style={{ color: "var(--text)" }}
        >
          {personal.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mt-5 mb-4 flex-wrap"
        >
          <span
            className="text-sm font-bold px-2 py-0.5 rounded"
            style={{ background: "var(--accent)", color: "white" }}
          >
            98% MATCH
          </span>
          <span className="text-sm" style={{ color: "var(--text-dim)" }}>
            {personal.location}
          </span>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded border"
            style={{ borderColor: "var(--border)", color: "var(--text-dim)" }}
          >
            {personal.relocation}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-lg text-base md:text-lg leading-relaxed mb-6"
          style={{ color: "var(--text-dim)" }}
        >
          Full-stack developer building REST APIs, distributed services and
          systems software across Java/Spring, Python/FastAPI and React.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {topTags.map((t) => (
            <span
              key={t}
              className="text-xs font-mono px-2.5 py-1 rounded border"
              style={{ borderColor: "var(--border)", color: "var(--text-dim)", background: "rgba(255,255,255,0.03)" }}
            >
              {t}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded transition-colors focus-ring"
            style={{ background: "var(--text)", color: "var(--bg)" }}
          >
            <Play size={18} fill="currentColor" /> View Projects
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded transition-colors focus-ring"
            style={{ background: "rgba(255,255,255,0.12)", color: "var(--text)" }}
          >
            <Info size={18} /> More Info
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
