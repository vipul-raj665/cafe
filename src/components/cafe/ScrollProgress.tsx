import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: sx, transformOrigin: "0% 50%" }}
      className="fixed left-0 top-0 z-[150] h-[2px] w-full bg-gold/70"
    />
  );
}