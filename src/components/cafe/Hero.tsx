import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/hero-pour.jpg";

const words = ["The", "ritual", "of", "slow", "pour"];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-charcoal text-cream flex items-end pb-16 md:pb-24 px-6 md:px-10">
      <motion.div style={{ y: yImg }} className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Slow pour of dark espresso into a cream porcelain cup"
          width={1920}
          height={1280}
          className="size-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-transparent to-transparent" />
      </motion.div>

      {/* Floating aroma particles */}
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute size-1 rounded-full bg-gold/60"
            style={{ left: `${(i * 73) % 100}%`, bottom: -20 }}
            animate={{ y: [-20, -700], opacity: [0, 0.7, 0], scale: [0.6, 1.4, 0.4] }}
            transition={{ duration: 9 + (i % 5), repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
        ))}
      </div>

      <motion.div style={{ y: yText, opacity }} className="relative z-10 w-full max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.5em] text-cream/60"
        >
          <span className="h-px w-12 bg-gold" />
          Artisan Roastery & Kitchen
        </motion.div>

        <h1 className="font-serif text-[clamp(3rem,11vw,12rem)] leading-[0.92] tracking-tight text-cream max-w-[18ch]">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.2em]">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 1.7 + i * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`inline-block ${i >= 3 ? "italic font-light text-gold/90" : ""}`}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.9 }}
          className="mt-12 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#reserve"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.25em] text-cream ring-1 ring-gold transition-all hover:bg-cream hover:text-charcoal"
          >
            Reserve a Table
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform group-hover:translate-x-1"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
          </a>
          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-cream/5 backdrop-blur px-8 py-4 text-[11px] uppercase tracking-[0.25em] text-cream ring-1 ring-cream/20 hover:bg-cream/10 transition-colors"
          >
            Explore Menu
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="mt-16 hidden md:flex items-end justify-between text-[10px] uppercase tracking-[0.3em] text-cream/40"
        >
          <span>Est. MMXIV — London</span>
          <span className="flex items-center gap-3">
            Scroll
            <span className="block h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}