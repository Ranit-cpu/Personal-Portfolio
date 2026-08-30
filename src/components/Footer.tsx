import { personal } from "../data/resume";

export default function Footer() {
  return (
    <footer
      className="border-t py-6 px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
      style={{ borderColor: "var(--border)", color: "var(--text-faint)" }}
    >
      <span>© {new Date().getFullYear()} {personal.name}</span>
      <span>Built with React · Framer Motion · Tailwind</span>
    </footer>
  );
}
