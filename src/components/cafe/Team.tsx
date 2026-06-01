import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";

const team = [
  { name: "Élise Marchand", role: "Head Barista", img: t2, quote: "Coffee is dialogue between the soil and the cup." },
  { name: "Tomás Reyes", role: "Lead Roaster", img: t1, quote: "Every roast is a thirty-minute meditation." },
  { name: "Sasha Lindqvist", role: "Pastry Chef", img: t3, quote: "Restraint is the only true luxury." },
];

export function Team() {
  return (
    <section id="team" className="relative py-32 md:py-48 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 md:col-span-7">
            <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">05 — Chef & Barista</span>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">The hands behind the ritual.</h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 text-foreground/60 text-sm leading-relaxed">
            A small team of obsessive craftspeople, drawn from kitchens and roasteries around the world. We hire for taste, not titles.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-sm bg-bone"
              data-cursor
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={m.img} alt={m.name} loading="lazy" className="size-full object-cover grayscale-[20%] transition-all duration-[1400ms] ease-out group-hover:grayscale-0 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-gold">{m.role}</span>
                  <h3 className="font-serif text-3xl mt-2">{m.name}</h3>
                  <p className="font-serif italic text-base text-cream/80 mt-3 max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-700">
                    &ldquo;{m.quote}&rdquo;
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between p-5 border-t border-foreground/10">
                <div className="flex gap-3 text-[10px] uppercase tracking-[0.2em] text-foreground/50">
                  <a href="#" className="hover:text-gold transition-colors">Instagram</a>
                  <a href="#" className="hover:text-gold transition-colors">Journal</a>
                </div>
                <span className="font-mono text-[10px] text-foreground/30">0{i + 1}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}