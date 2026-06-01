export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/70 py-20 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-5">
          <span className="font-serif text-4xl text-cream block mb-6">Véronique<span className="text-gold">.</span></span>
          <p className="text-sm max-w-sm leading-relaxed">A quiet celebration of the botanical, the temporal, and the slowly poured.</p>
        </div>
        <div className="col-span-6 md:col-span-2">
          <h5 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Visit</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#story" className="hover:text-gold transition-colors">Story</a></li>
            <li><a href="#menu" className="hover:text-gold transition-colors">Menu</a></li>
            <li><a href="#reserve" className="hover:text-gold transition-colors">Reserve</a></li>
          </ul>
        </div>
        <div className="col-span-6 md:col-span-2">
          <h5 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Studio</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#events" className="hover:text-gold transition-colors">Events</a></li>
            <li><a href="#team" className="hover:text-gold transition-colors">Team</a></li>
            <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
          </ul>
        </div>
        <div className="col-span-12 md:col-span-3">
          <h5 className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Newsletter</h5>
          <form className="flex items-center border-b border-cream/15 focus-within:border-gold transition-colors">
            <input type="email" placeholder="Your email" className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-cream/40" />
            <button className="text-[10px] uppercase tracking-[0.3em] text-gold hover:text-cream transition-colors">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="mx-auto max-w-[1400px] mt-16 pt-6 border-t border-cream/10 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.3em] text-cream/40">
        <span>© {new Date().getFullYear()} Véronique Café & Roastery</span>
        <span>Crafted slowly in London</span>
      </div>
    </footer>
  );
}