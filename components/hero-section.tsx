import { Star } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/hero.png)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-burgundy/80 via-burgundy/70 to-burgundy/90" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-28 text-center md:py-32">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-burgundy/40 px-4 py-1.5 backdrop-blur-sm">
          <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Pure Vegetarian &middot; Mehsana, Gujarat
          </span>
        </div>

        <h1 className="text-balance font-serif text-5xl font-bold leading-tight text-cream md:text-7xl">
          Spice <span className="text-gold">Garden</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-cream/85 md:text-xl">
          A Michelin-inspired celebration of Indian vegetarian cuisine, where heritage
          recipes meet artful presentation.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#reserve"
            className="w-full rounded-full bg-gold px-8 py-3.5 text-center text-sm font-semibold uppercase tracking-wider text-gold-foreground shadow-lg transition-transform hover:scale-105 sm:w-auto"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="w-full rounded-full border border-cream/50 px-8 py-3.5 text-center text-sm font-semibold uppercase tracking-wider text-cream transition-colors hover:bg-cream hover:text-burgundy sm:w-auto"
          >
            Explore Menu
          </a>
        </div>
      </div>
    </section>
  )
}
