import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/skills", label: "Stack" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/education", label: "Education" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
        style={{
          background: scrolled ? "var(--bg)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        <nav className="mx-auto max-w-[1400px] px-5 md:px-10 h-16 flex items-center justify-between">
          <Link to="/" className="font-display text-3xl tracking-wide focus-ring" style={{ color: "var(--accent)" }}>
            RANIT<span style={{ color: "var(--text)" }}>.</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {links.slice(1).map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className="relative py-1 transition-colors focus-ring"
                  style={({ isActive }) => ({ color: isActive ? "var(--text)" : "var(--text-dim)" })}
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full"
                          style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent-glow)" }}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="/Ranit_Saha_Resume.pdf"
              download
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded transition-colors focus-ring"
              style={{ background: "var(--accent)", color: "white" }}
            >
              <Download size={15} /> Resume
            </a>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              className="lg:hidden focus-ring"
              style={{ color: "var(--text)" }}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: "var(--bg)" }}
          >
            <div className="absolute inset-0 cyber-grid opacity-50" />
            <ul className="relative flex flex-col items-center justify-center h-full gap-8 font-display text-4xl">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    style={({ isActive }) => ({ color: isActive ? "var(--accent)" : "var(--text)" })}
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href="/Ranit_Saha_Resume.pdf"
                  download
                  className="text-base font-body px-5 py-2.5 rounded"
                  style={{ background: "var(--accent)", color: "white" }}
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
