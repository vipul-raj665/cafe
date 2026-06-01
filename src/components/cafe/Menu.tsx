import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import latte from "@/assets/menu-latte.jpg";
import espresso from "@/assets/menu-espresso.jpg";
import coldbrew from "@/assets/menu-coldbrew.jpg";
import tea from "@/assets/menu-tea.jpg";
import dessert from "@/assets/menu-dessert.jpg";
import breakfast from "@/assets/menu-breakfast.jpg";
import matcha from "@/assets/menu-matcha.jpg";

type Item = { name: string; tagline: string; price: string; cat: string; img: string };

const items: Item[] = [
  { name: "Velvet Oat Latte", tagline: "Single-origin Ethiopian, steamed artisan oat.", price: "7.50", cat: "Coffee", img: latte },
  { name: "Noir Reserve Espresso", tagline: "Brazilian single origin, 28-second pull.", price: "5.00", cat: "Espresso", img: espresso },
  { name: "Kyoto Cold Drip", tagline: "12-hour slow extraction, stone fruit & cocoa.", price: "9.00", cat: "Cold Brew", img: coldbrew },
  { name: "Ceremonial Matcha", tagline: "Uji stone-ground, whisked to a silken froth.", price: "8.50", cat: "Tea", img: matcha },
  { name: "Earl Grey Royale", tagline: "Bergamot, blue cornflower, raw honey.", price: "6.00", cat: "Tea", img: tea },
  { name: "Cacao Sphere", tagline: "70% ganache, gold leaf, violet petal.", price: "12.00", cat: "Desserts", img: dessert },
  { name: "Avocado Sourdough", tagline: "Poached egg, chili oil, fresh herbs.", price: "14.00", cat: "Breakfast", img: breakfast },
  { name: "Flat White", tagline: "Honduras micro-lot, velveted whole milk.", price: "5.50", cat: "Coffee", img: latte },
  { name: "Nitro Cold Brew", tagline: "Cascara, cream nitro, served on tap.", price: "8.00", cat: "Cold Brew", img: coldbrew },
];

const cats = ["All", "Coffee", "Espresso", "Cold Brew", "Tea", "Desserts", "Breakfast"] as const;

export function Menu() {
  const [active, setActive] = useState<(typeof cats)[number]>("All");
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  return (
    <section id="menu" className="relative bg-bone py-32 md:py-48 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">02 — Curated Menu</span>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">Signature offerings.</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`relative rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-all ${
                  active === c
                    ? "border-charcoal bg-charcoal text-cream"
                    : "border-foreground/15 text-foreground/60 hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.name}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer"
                data-cursor
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-foreground/5 mb-5">
                  <motion.img
                    src={item.img}
                    alt={item.name}
                    width={800}
                    height={1000}
                    loading="lazy"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    className="size-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-charcoal/70 to-transparent">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-cream/90">{item.cat}</span>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl group-hover:italic transition-all">{item.name}</h3>
                    <p className="text-xs text-foreground/55 mt-1 max-w-[36ch]">{item.tagline}</p>
                  </div>
                  <span className="font-serif text-lg text-foreground/80 shrink-0">£{item.price}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}