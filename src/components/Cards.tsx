import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { Award, FileBadge, Info, Github } from "lucide-react";
import type { projects as projectsType } from "../data/resume";
import { skillIcons } from "../data/skillIcons";

export function SkillCard({
  title,
  items,
  onOpen,
}: {
  title: string;
  items: string[];
  onOpen?: () => void;
}) {
  return (
    <motion.div
      onClick={onOpen}
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="glow-border shrink-0 w-[260px] md:w-[300px] rounded-md border p-5 cursor-pointer relative"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <h3 className="font-display text-xl mb-3 tracking-wide" style={{ color: "var(--accent)" }}>
        {title}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {items.map((s) => {
          const Icon = skillIcons[s];
          return (
            <span
              key={s}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-1 rounded"
              style={{ background: "rgba(255,255,255,0.06)", color: "var(--text-dim)" }}
            >
              {Icon && <Icon size={12} style={{ color: "var(--text-dim)" }} />}
              {s}
            </span>
          );
        })}
      </div>
    </motion.div>
  );

}


export function CodingProfileCard({
  platform,
  username,
  solved,
  breakdown,
}: {
  platform: string;
  username: string;
  solved: number;
  breakdown: { easy: number; medium: number; hard: number };
}) {
  const max = breakdown.easy + breakdown.medium + breakdown.hard;

  const profileLinks: Record<string, string> = {
    TakeUForward: "https://takeuforward.org/profile/Ranit",
    LeetCode: "https://leetcode.com/u/Rony2003/",
  };

  const profileUrl = profileLinks[platform];

  return (
    <motion.a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="shrink-0 w-[260px] md:w-[300px] rounded-md border p-5 block cursor-pointer"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        textDecoration: "none",
      }}
      aria-label={`View ${platform} profile for @${username}`}
    >
      <div className="flex items-baseline justify-between mb-3">
        <h3
          className="font-display text-xl tracking-wide"
          style={{ color: "var(--text)" }}
        >
          {platform}
        </h3>

        <span
          className="text-xs font-mono"
          style={{ color: "var(--text-faint)" }}
        >
          @{username}
        </span>
      </div>

      <div
        className="text-3xl font-bold mb-3"
        style={{ color: "var(--accent)" }}
      >
        {solved}
        <span
          className="text-sm ml-2 font-normal"
          style={{ color: "var(--text-faint)" }}
        >
          solved
        </span>
      </div>

      <div
        className="flex h-1.5 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <div
          style={{
            width: `${(breakdown.easy / max) * 100}%`,
            background: "#4ADE80",
          }}
        />

        <div
          style={{
            width: `${(breakdown.medium / max) * 100}%`,
            background: "var(--accent)",
          }}
        />

        <div
          style={{
            width: `${(breakdown.hard / max) * 100}%`,
            background: "#F87171",
          }}
        />
      </div>

      <div
        className="flex justify-between mt-2 text-[11px] font-mono"
        style={{ color: "var(--text-faint)" }}
      >
        <span>{breakdown.easy}E</span>
        <span>{breakdown.medium}M</span>
        <span>{breakdown.hard}H</span>
      </div>

      <div
        className="mt-4 text-xs font-medium"
        style={{ color: "var(--accent)" }}
      >
        View Profile ↗
      </div>
    </motion.a>
  );
}

export function AchievementCard({ title, type }: { title: string; type: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="shrink-0 w-[260px] md:w-[300px] rounded-md border p-5 flex flex-col gap-4"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <div
        className="w-10 h-10 rounded flex items-center justify-center"
        style={{ background: "rgba(214,48,60,0.18)", color: "var(--accent)" }}
      >
        {type === "Achievement" ? <Award size={18} /> : <FileBadge size={18} />}
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--text)" }}>
        {title}
      </p>
      <span className="text-[11px] font-mono mt-auto" style={{ color: "var(--text-faint)" }}>
        {type.toUpperCase()}
      </span>
    </motion.div>
  );
}

type Project = (typeof projectsType)[number];

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 300, damping: 25 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 300, damping: 25 });
  const glareX = useTransform(mx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(my, [0, 1], ["0%", "100%"]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const handlePointerLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={{ scale: 1.08, y: -8, zIndex: 10 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      style={{ rotateX, rotateY, transformPerspective: 800, borderColor: "var(--border)", background: "var(--surface)" }}
      className="glow-border group shrink-0 w-[280px] md:w-[320px] rounded-md border overflow-hidden cursor-pointer relative"
      onClick={onOpen}
    >
      <div
        className="h-36 flex items-center justify-center px-4 text-center relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(214,48,60,0.25), rgba(20,20,22,0.9))",
        }}
      >
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.18), transparent 55%)`
            ),
          }}
        />
        <span className="font-mono text-[11px] flex flex-wrap gap-1 justify-center" style={{ color: "var(--text-dim)" }}>
          {project.flow.join("  →  ")}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-display text-lg tracking-wide mb-2" style={{ color: "var(--text)" }}>
          {project.name}
        </h3>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold" style={{ color: "#4ADE80" }}>
            {90 + project.technologies.length}% match
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.technologies.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
              style={{ borderColor: "var(--border)", color: "var(--text-faint)" }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "var(--accent)" }}>
          <Info size={13} /> More Info
        </div>
      </div>

      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.85) 100%)" }}
      >
        <span className="text-xs flex items-center gap-1.5" style={{ color: "white" }}>
          <Github size={13} /> View source
        </span>
      </div>
    </motion.div>
  );
}