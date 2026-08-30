import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Row({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const updateArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 8);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section id={id} className="relative py-6 md:py-8">
      <h2
        className="font-display text-2xl md:text-3xl tracking-wide mb-4 px-5 md:px-10"
        style={{ color: "var(--text)" }}
      >
        {title}
      </h2>

      <div className="relative group/row">
        {showLeft && (
          <button
            aria-label={`Scroll ${title} left`}
            onClick={() => scrollBy(-1)}
            className="hidden md:flex absolute left-0 top-0 bottom-0 z-20 w-14 items-center justify-center row-fade-right opacity-0 group-hover/row:opacity-100 transition-opacity focus-ring"
            style={{ color: "var(--text)" }}
          >
            <ChevronLeft size={32} />
          </button>
        )}

        <div
          ref={scrollerRef}
          onScroll={updateArrows}
          className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar px-5 md:px-10 pb-2 scroll-smooth"
        >
          {children}
        </div>

        {showRight && (
          <button
            aria-label={`Scroll ${title} right`}
            onClick={() => scrollBy(1)}
            className="hidden md:flex absolute right-0 top-0 bottom-0 z-20 w-14 items-center justify-center row-fade-left opacity-0 group-hover/row:opacity-100 transition-opacity focus-ring"
            style={{ color: "var(--text)" }}
          >
            <ChevronRight size={32} />
          </button>
        )}
      </div>
    </section>
  );
}
