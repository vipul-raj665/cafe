import { Reveal } from "./Reveal";
import storyMachine from "@/assets/story-machine.jpg";
import storyTamp from "@/assets/story-tamp.jpg";
import { motion } from "framer-motion";

const timeline = [
  { year: "2014", text: "The first roast in a small brick alleyway in East London." },
  { year: "2017", text: "Partnership with a Yirgacheffe cooperative, direct trade only." },
  { year: "2020", text: "Our flagship space opens — designed as a sanctuary, not a shop." },
  { year: "2024", text: "A decade of slow craft. The ritual continues." },
];

export function Story() {
  return (
    <section id="story" className="relative py-32 md:py-48 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-20 flex flex-wrap items-end justify-between gap-8">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">01 — Our Story</span>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight max-w-[18ch]">
              Every bean tells a story of <span className="italic text-gold">patience</span>, terrain, and craft.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-foreground/70">
            Founded in 2014 by Marcus Véronique, our space was conceived as a sanctuary from the relentless pace of urban life. We prioritize the sensory experience over the transaction.
          </p>
        </Reveal>

        <div className="grid grid-cols-12 gap-6">
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="overflow-hidden rounded-sm">
              <motion.img
                src={storyMachine}
                alt="Vintage brass espresso machine in our flagship space"
                width={1080}
                height={1350}
                loading="lazy"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="size-full object-cover aspect-[4/5]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="col-span-12 lg:col-span-7 flex flex-col gap-6">
            <div className="bg-charcoal text-cream rounded-sm p-10 md:p-14 flex flex-col justify-between min-h-[320px]">
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold">A note from the founder</span>
              <div>
                <p className="font-serif italic text-2xl md:text-4xl leading-snug max-w-[34ch] text-cream/90">
                  &ldquo;We don't just serve coffee. We curate moments of stillness in a world that never stops moving.&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="size-10 rounded-full bg-gold/80" />
                  <div>
                    <div className="text-sm font-medium">Marcus Véronique</div>
                    <div className="text-[10px] uppercase tracking-widest text-cream/50">Founder, Head Roaster</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 sm:col-span-5 overflow-hidden rounded-sm">
                <motion.img
                  src={storyTamp}
                  alt="Barista tamping freshly ground coffee"
                  width={800}
                  height={800}
                  loading="lazy"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.2 }}
                  className="size-full object-cover aspect-square"
                />
              </div>
              <div className="col-span-12 sm:col-span-7 bg-bone rounded-sm p-8">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-gold mb-6">Heritage Timeline</span>
                <ol className="relative border-l border-foreground/10 pl-6 space-y-5">
                  {timeline.map((t, i) => (
                    <motion.li
                      key={t.year}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.7 }}
                      className="relative"
                    >
                      <span className="absolute -left-[29px] top-1.5 size-2 rounded-full bg-gold ring-4 ring-bone" />
                      <div className="font-serif text-xl text-charcoal">{t.year}</div>
                      <div className="text-xs text-foreground/60 mt-0.5 leading-relaxed">{t.text}</div>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}