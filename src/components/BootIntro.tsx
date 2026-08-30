import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";

const FIRST = "RANIT";
const LAST = "SAHA";

// Drop your licensed audio file at public/sounds/boot-chime.mp3
// (any of .mp3/.ogg/.wav works — just update the extension below to match).
const BOOT_SOUND_SRC = "./nouveau-jingle-netflix.mp3";

export default function BootIntro() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const progress = useMotionValue(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(BOOT_SOUND_SRC);
    audio.preload = "auto";
    audioRef.current = audio;
    return () => {
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!visible) return;

    let played = false;
    const unlock = () => {
      if (played) return;
      played = true;
      // Browsers refuse to play audio until a real user gesture
      // (click/tap/keypress) has occurred, so this only fires from
      // directly inside the gesture handler. .catch() silences the
      // benign "no supported source" error if the file isn't in place yet.
      audioRef.current?.play().catch(() => {});
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    const controls = animate(progress, 100, {
      duration: 2,
      ease: "linear",
      onUpdate: (v) => setPercent(Math.round(v)),
      onComplete: () => {
        setTimeout(() => setVisible(false), 250);
      },
    });

    return () => {
      controls.stop();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [visible, progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden"
          style={{ background: "var(--bg)", transformPerspective: 1200, transformOrigin: "50% 50%" }}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            rotateX: 90,
            scale: 0.9,
            filter: "blur(8px)",
          }}
          transition={{ duration: 0.6, ease: [0.6, 0, 0.4, 1] }}
        >
          <div className="absolute inset-0 cyber-grid opacity-70" />
          <div className="absolute inset-0 scanline" />

          {/* corner brackets */}
          {[
            "top-6 left-6 border-t border-l",
            "top-6 right-6 border-t border-r",
            "bottom-6 left-6 border-b border-l",
            "bottom-6 right-6 border-b border-r",
          ].map((pos) => (
            <motion.div
              key={pos}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 0.4 }}
              className={`absolute w-8 h-8 ${pos}`}
              style={{ borderColor: "var(--accent)" }}
            />
          ))}

          <div className="relative flex flex-col items-center">
            <motion.h1
              initial={{ scale: 1.35, opacity: 0, rotateX: 25, y: 20 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-7xl md:text-9xl tracking-wide flex gap-4 md:gap-5"
              style={{ transformPerspective: 900 }}
            >
              <span className="name-3d name-3d-red">{FIRST}</span>
              <span className="name-3d name-3d-white">{LAST}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="mt-6 w-56 md:w-72"
            >
              <div className="h-[2px] w-full rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                <motion.div
                  className="h-full"
                  style={{ background: "var(--accent)", boxShadow: "0 0 10px var(--accent-glow)", width: `${percent}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
                <span>INITIALIZING SYSTEM</span>
                <span>{percent}%</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}