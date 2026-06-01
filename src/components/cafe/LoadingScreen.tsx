import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-charcoal text-cream"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.svg
              width="48"
              height="64"
              viewBox="0 0 48 64"
              initial={{ rotate: -10, y: 4, opacity: 0 }}
              animate={{ rotate: [-10, 8, -6, 0], y: [4, -2, 2, 0], opacity: 1 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              aria-hidden
            >
              <ellipse cx="24" cy="32" rx="18" ry="28" fill="#b8926a" />
              <path d="M24 6 C24 30, 24 34, 24 58" stroke="#1c1c1b" strokeWidth="1.5" fill="none" />
            </motion.svg>
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-[10px] uppercase text-cream/60"
            >
              Véronique
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}