import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import g4 from "@/assets/gallery-4.jpg";

const slots = ["08:00", "09:30", "11:00", "12:30", "14:00", "16:00", "18:30", "20:00"];

function nextDays(n: number) {
  const out: { date: Date; label: string; day: string }[] = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({
      date: d,
      label: d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      day: d.toLocaleDateString("en-GB", { weekday: "short" }),
    });
  }
  return out;
}

export function Reservation() {
  const days = useMemo(() => nextDays(10), []);
  const [dayIdx, setDayIdx] = useState(1);
  const [slot, setSlot] = useState("11:00");
  const [guests, setGuests] = useState(2);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <section id="reserve" className="relative py-32 md:py-48 px-6 md:px-10 bg-bone">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 text-center max-w-[36ch] mx-auto">
          <span className="block text-[10px] uppercase tracking-[0.5em] text-gold mb-6">06 — Reservations</span>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">Join us for the ritual.</h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 relative rounded-md overflow-hidden bg-charcoal text-cream p-8 md:p-12">
            <div className="absolute inset-0 opacity-30">
              <img src={g4} alt="" loading="lazy" className="size-full object-cover" />
              <div className="absolute inset-0 bg-charcoal/70" />
            </div>
            <div className="relative">
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="rounded-sm bg-cream/5 backdrop-blur p-5 border border-cream/10">
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-gold mb-3">Guests</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setGuests(Math.max(1, guests - 1))} className="size-9 rounded-full border border-cream/20 hover:border-gold hover:text-gold transition-colors" aria-label="decrease">−</button>
                    <span className="font-serif text-2xl flex-1 text-center">{guests}</span>
                    <button onClick={() => setGuests(Math.min(12, guests + 1))} className="size-9 rounded-full border border-cream/20 hover:border-gold hover:text-gold transition-colors" aria-label="increase">+</button>
                  </div>
                </div>
                <div className="rounded-sm bg-cream/5 backdrop-blur p-5 border border-cream/10">
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-gold mb-3">Time</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {slots.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSlot(s)}
                        className={`text-[11px] py-1.5 rounded-sm border transition-all ${
                          slot === s ? "border-gold bg-gold text-charcoal" : "border-cream/15 text-cream/60 hover:border-cream/40"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <label className="block text-[10px] uppercase tracking-[0.3em] text-gold mb-3">Date</label>
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 mb-8">
                {days.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setDayIdx(i)}
                    className={`shrink-0 flex flex-col items-center w-16 py-3 rounded-sm border transition-all ${
                      dayIdx === i ? "border-gold bg-gold/10" : "border-cream/15 hover:border-cream/40"
                    }`}
                  >
                    <span className="text-[9px] uppercase tracking-widest text-cream/50">{d.day}</span>
                    <span className="font-serif text-lg mt-1">{d.label}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setConfirmed(true)}
                className="w-full bg-gold text-charcoal py-5 font-medium tracking-[0.2em] text-[11px] uppercase rounded-sm hover:bg-cream transition-colors"
              >
                Confirm Reservation
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-cream rounded-md p-8 md:p-10 border border-foreground/10 flex flex-col justify-between">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-gold mb-4">Your Reservation</span>
              <div className="space-y-6">
                {[
                  { k: "Guests", v: `${guests} ${guests === 1 ? "person" : "people"}` },
                  { k: "Date", v: days[dayIdx]?.date.toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "long" }) ?? "—" },
                  { k: "Time", v: slot },
                  { k: "Location", v: "482 Artisan Row, London EC1A 2BN" },
                ].map((r) => (
                  <div key={r.k} className="flex items-start justify-between border-b border-foreground/10 pb-3">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-foreground/50">{r.k}</span>
                    <span className="font-serif text-lg text-right max-w-[60%]">{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-foreground/55 mt-8 leading-relaxed">
              We hold tables for 15 minutes past your reservation. Cancellations within 4 hours forfeit deposit on private bookings.
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {confirmed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[140] grid place-items-center bg-charcoal/80 backdrop-blur-xl p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="bg-cream text-charcoal rounded-md p-12 max-w-md text-center"
            >
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="mx-auto mb-6 size-14 rounded-full bg-gold grid place-items-center text-cream">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5 5L20 7" /></svg>
              </motion.div>
              <h3 className="font-serif text-3xl mb-3">Reservation requested</h3>
              <p className="text-sm text-foreground/60 mb-6">
                We&apos;ve received your request for {guests} on {days[dayIdx]?.label} at {slot}. A confirmation arrives shortly.
              </p>
              <button onClick={() => setConfirmed(false)} className="text-[10px] uppercase tracking-[0.3em] text-gold hover:text-charcoal transition-colors">
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}