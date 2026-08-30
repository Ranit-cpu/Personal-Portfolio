import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-5 text-center">
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <span className="font-mono text-xs tracking-[0.25em] mb-4" style={{ color: "var(--accent)" }}>
        ERROR 404
      </span>
      <h1 className="font-display text-5xl md:text-6xl mb-4 text-glow" style={{ color: "var(--text)" }}>
        SIGNAL LOST
      </h1>
      <p className="max-w-sm mb-8" style={{ color: "var(--text-dim)" }}>
        This coordinate doesn't exist in the system. Let's get you back on course.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded focus-ring"
        style={{ background: "var(--accent)", color: "white" }}
      >
        Return Home
      </Link>
    </div>
  );
}
