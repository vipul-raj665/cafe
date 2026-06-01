import { useState } from "react";
import { Reveal } from "./Reveal";

const socials = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "X / Twitter", href: "#" },
  { label: "WhatsApp", href: "https://wa.me/442079460123" },
  { label: "Email", href: "mailto:hello@veronique.cafe" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-32 md:py-48 px-6 md:px-10 bg-bone">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 max-w-[36ch]">
          <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">10 — Contact</span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
            Stay in <span className="italic text-gold">touch</span>.
          </h2>
        </Reveal>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-7 rounded-md overflow-hidden border border-border bg-card">
            <iframe
              title="Véronique location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1098%2C51.5165%2C-0.0975%2C51.5230&layer=mapnik&marker=51.5197%2C-0.1036"
              className="w-full h-[360px] md:h-[420px] border-0 grayscale-[40%]"
              loading="lazy"
            />
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border border-t border-border">
              <div className="p-6">
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">Location</h4>
                <p className="text-sm text-foreground/75 leading-relaxed">482 Artisan Row<br />East District<br />London EC1A 2BN</p>
              </div>
              <div className="p-6">
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">Hours</h4>
                <ul className="text-sm text-foreground/75 space-y-1.5">
                  <li className="flex justify-between"><span>Mon — Fri</span><span>07—19</span></li>
                  <li className="flex justify-between"><span>Sat — Sun</span><span>08—20</span></li>
                </ul>
              </div>
              <div className="p-6">
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">Direct</h4>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  <a href="mailto:hello@veronique.cafe" className="hover:text-gold transition-colors">hello@veronique.cafe</a><br />
                  <a href="tel:+442079460123" className="hover:text-gold transition-colors">+44 20 7946 0123</a>
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="col-span-12 lg:col-span-5 rounded-md border border-border bg-card p-8 md:p-10 flex flex-col gap-6"
          >
            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-2">Name</span>
                <input required type="text" className="w-full bg-transparent border-b border-foreground/15 py-2 outline-none focus:border-gold transition-colors text-base" />
              </label>
              <label className="block">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-2">Email</span>
                <input required type="email" className="w-full bg-transparent border-b border-foreground/15 py-2 outline-none focus:border-gold transition-colors text-base" />
              </label>
            </div>
            <label className="block">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-2">Subject</span>
              <input type="text" placeholder="Private event, press, wholesale…" className="w-full bg-transparent border-b border-foreground/15 py-2 outline-none focus:border-gold transition-colors text-base" />
            </label>
            <label className="block">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-2">Message</span>
              <textarea rows={4} className="w-full bg-transparent border-b border-foreground/15 py-2 outline-none focus:border-gold transition-colors text-base resize-none" />
            </label>

            <button type="submit" className="mt-2 rounded-full bg-charcoal text-cream py-4 text-[11px] uppercase tracking-[0.25em] hover:bg-gold transition-colors">
              {sent ? "Sent — Thank you" : "Send Message"}
            </button>

            <div className="pt-4 border-t border-border">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-3">Or find us on</span>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="text-foreground/70 hover:text-gold transition-colors">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}