import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const events = [
  { date: "12 Jun", title: "Vinyl Sessions with Léa Noire", tag: "Live Music", time: "19:00 — 22:00" },
  { date: "21 Jun", title: "Single-Origin Cupping: Ethiopia", tag: "Tasting", time: "10:00 — 12:00" },
  { date: "04 Jul", title: "Pastry Masterclass with Sasha L.", tag: "Workshop", time: "14:00 — 17:00" },
  { date: "18 Jul", title: "Jazz Quartet — Midsummer Set", tag: "Live Music", time: "20:00 — 23:00" },
];

export function Events() {
  return (
    <section id="events" className="relative py-32 md:py-48 px-6 md:px-10 bg-charcoal text-cream">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 md:col-span-7">
            <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">08 — Events & Live Music</span>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">After-hours, in our voice.</h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 text-cream/55 text-sm leading-relaxed">
            Intimate sets, cuppings and pastry workshops. Limited seats, always.
          </p>
        </Reveal>

        <ul className="divide-y divide-cream/10 border-y border-cream/10">
          {events.map((e, i) => (
            <motion.li
              key={e.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.8 }}
              className="group grid grid-cols-12 items-center gap-4 py-8 cursor-pointer hover:bg-cream/[0.03] -mx-4 px-4 transition-colors"
              data-cursor
            >
              <div className="col-span-3 md:col-span-2 font-serif text-3xl md:text-4xl text-gold">{e.date}</div>
              <div className="col-span-9 md:col-span-6">
                <h3 className="font-serif text-2xl md:text-3xl group-hover:italic transition-all">{e.title}</h3>
                <span className="text-[10px] uppercase tracking-[0.3em] text-cream/40 mt-1 inline-block">{e.tag}</span>
              </div>
              <div className="hidden md:block col-span-2 text-cream/60 text-sm">{e.time}</div>
              <div className="hidden md:flex col-span-2 justify-end">
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-cream/60 group-hover:text-gold transition-colors">
                  Reserve
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform group-hover:translate-x-1"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}