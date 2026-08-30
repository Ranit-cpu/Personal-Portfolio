import { motion } from "framer-motion";
import type { ReactNode } from "react";

const variants = {
  initial: { opacity: 0, rotateY: -18, rotateX: 4, scale: 0.92, x: 60, filter: "blur(10px)" },
  animate: { opacity: 1, rotateY: 0, rotateX: 0, scale: 1, x: 0, filter: "blur(0px)" },
  exit: { opacity: 0, rotateY: 18, rotateX: -4, scale: 0.92, x: -60, filter: "blur(10px)" },
};

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1400, willChange: "transform, opacity, filter" }}
    >
      {children}
      <motion.div
        aria-hidden
        className="page-warp-flash"
        initial={{ opacity: 0.55 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      />
    </motion.div>
  );
}
