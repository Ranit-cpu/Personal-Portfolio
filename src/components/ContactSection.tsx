import { Mail, Phone, MapPin, Github, Linkedin, Globe, Download } from "lucide-react";
import { personal } from "../data/resume";

const links = [
  { label: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}`, icon: Phone },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ranit-saha-b58984225/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/Ranit-cpu", icon: Github },
  // { label: "Portfolio", href: personal.portfolio, icon: Globe },
];

export default function ContactSection() {
  return (
    <section id="contact" className="px-5 md:px-10 py-16 md:py-20">
      <div
        className="rounded-lg border p-8 md:p-12 relative overflow-hidden"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 80% at 15% 20%, rgba(214,48,60,0.18), transparent 60%)" }}
        />
        <div className="relative">
          <h2 className="font-display text-3xl md:text-4xl tracking-wide max-w-xl leading-tight mb-3" style={{ color: "var(--text)" }}>
            Open to graduate software engineering roles —{" "}
            <span style={{ color: "var(--accent)" }}>{personal.relocation.toLowerCase()}</span>.
          </h2>

          <div className="flex items-center gap-2 text-sm mb-8" style={{ color: "var(--text-dim)" }}>
            <MapPin size={15} />
            {personal.location}
          </div>

          <div className="flex flex-wrap gap-3">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded transition-colors focus-ring hover:-translate-y-0.5"
                style={{ background: "rgba(255,255,255,0.08)", color: "var(--text)" }}
              >
                <Icon size={15} />
                {label}
              </a>
            ))}
            <a
              href="/Ranit_Saha_Resume.pdf"
              download
              className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded transition-transform hover:-translate-y-0.5 focus-ring"
              style={{ background: "var(--accent)", color: "white" }}
            >
              <Download size={15} />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
