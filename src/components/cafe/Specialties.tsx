import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import latte from "@/assets/menu-latte.jpg";
import coldbrew from "@/assets/menu-coldbrew.jpg";
import dessert from "@/assets/menu-dessert.jpg";

const specials = [
  { name: "Obsidian Latte", note: "Activated charcoal, vanilla bean, 24k gold leaf", img: latte, price: "14" },
  { name: "Midnight Reserve", note: "18-hour cold brew, citrus peel, oak finish", img: coldbrew, price: "12" },
  { name: "Velvet Cacao Sphere", note: "Ruby chocolate, rose dust, pistachio crumb", img: dessert, price: "18" },
];

function Card3D({ s, i }: { s: (typeof specials)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: i * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className="relative group rounded-md overflow-hidden bg-espresso text-cream"
      data-cursor
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img src={s.img} alt={s.name} loading="lazy" className="size-full object-cover opacity-90 transition-transform duration-[1500ms] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(184,146,106,0.25), transparent 60%)",
          }}
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold">Signature</span>
          <h3 className="font-serif text-3xl mt-2">{s.name}</h3>
          <p className="text-xs text-cream/60 mt-2 max-w-[28ch]">{s.note}</p>
        </div>
        <span className="font-serif text-2xl text-cream/80">£{s.price}</span>
      </div>
    </motion.div>
  );
}

export function Specialties() {
  return (
    <section className="relative bg-charcoal text-cream py-32 md:py-48 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 max-w-[36ch]">
          <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">04 — Featured Specialties</span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
            Limited runs, <span className="italic text-gold/90">crafted slowly</span>.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specials.map((s, i) => (
            <Card3D key={s.name} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}