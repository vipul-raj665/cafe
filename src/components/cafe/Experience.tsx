import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";

const images = [
  { src: g1, alt: "Warm interior with leather banquettes and arched windows", span: "row-span-2" },
  { src: g3, alt: "Brass espresso bar with barista at work", span: "" },
  { src: g5, alt: "Roasted coffee beans on a wooden surface", span: "" },
  { src: g2, alt: "Flatlay of artisan coffee setup with chemex and beans", span: "" },
  { src: g4, alt: "Quiet café corner with morning light", span: "row-span-2" },
];

export function Experience() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="experience" className="relative py-32 md:py-48 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 md:col-span-7">
            <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">03 — The Experience</span>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
              A space designed for the <span className="italic text-gold">senses</span>.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 text-foreground/60 text-sm leading-relaxed">
            Brass, oak, warm limestone, and the soft hum of a Marzocco. Our flagship was designed to feel like the inside of a beloved book — quiet, considered, intentional.
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[240px] gap-4">
          {images.map((img, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={() => setOpen(img.src)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-sm bg-foreground/5 ${img.span}`}
              data-cursor
              aria-label={`Open ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-700" />
              <div className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.3em] text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                view
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] grid place-items-center bg-charcoal/90 backdrop-blur-xl p-6"
            onClick={() => setOpen(null)}
          >
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              src={open}
              alt="Gallery preview"
              className="max-h-[88vh] max-w-[88vw] rounded-sm object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}