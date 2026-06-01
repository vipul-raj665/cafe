import { Reveal } from "./Reveal";

const reviews = [
  { name: "Olivia M.", title: "Vogue Living", stars: 5, text: "An exercise in restraint and craft. The Obsidian Latte alone is worth the trip." },
  { name: "Daniel K.", title: "Monocle", stars: 5, text: "A rare space where the architecture, the coffee and the staff all sing in the same key." },
  { name: "Aiko T.", title: "Kinfolk", stars: 5, text: "I came for an espresso. I stayed two hours and wrote a chapter." },
  { name: "Marcus E.", title: "Wallpaper*", stars: 5, text: "The most considered café we have visited in London this year." },
  { name: "Priya R.", title: "FT Weekend", stars: 5, text: "Service is intuitive, almost telepathic. The matcha is sublime." },
  { name: "Jonas B.", title: "Cereal", stars: 5, text: "Stillness, distilled. A study in how a room can hold the body." },
];

function Row({ direction = "left" as "left" | "right" }) {
  return (
    <div className="relative overflow-hidden py-2">
      <div
        className={`flex gap-6 w-max ${direction === "left" ? "animate-[scroll-left_60s_linear_infinite]" : "animate-[scroll-right_60s_linear_infinite]"}`}
      >
        {[...reviews, ...reviews].map((r, i) => (
          <article key={i} className="w-[360px] md:w-[440px] shrink-0 rounded-md border border-border bg-card p-8">
            <div className="flex gap-1 text-gold mb-4">
              {Array.from({ length: r.stars }).map((_, k) => (
                <svg key={k} width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.7 4.2L18 21l-6-4.5L6 21l1.7-7.8L2 9h7z" /></svg>
              ))}
            </div>
            <p className="font-serif italic text-xl leading-snug text-foreground/85">&ldquo;{r.text}&rdquo;</p>
            <div className="mt-6 flex items-center justify-between text-[10px] uppercase tracking-[0.25em]">
              <span className="text-foreground">{r.name}</span>
              <span className="text-gold">{r.title}</span>
            </div>
          </article>
        ))}
      </div>
      <style>{`
        @keyframes scroll-left { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes scroll-right { from { transform: translateX(-50%) } to { transform: translateX(0) } }
      `}</style>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      <Reveal className="mb-16 px-6 md:px-10 text-center max-w-[40ch] mx-auto">
        <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">07 — Praise</span>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
          Quietly <span className="italic text-gold">celebrated</span>.
        </h2>
      </Reveal>
      <div className="space-y-4">
        <Row direction="left" />
        <Row direction="right" />
      </div>
    </section>
  );
}