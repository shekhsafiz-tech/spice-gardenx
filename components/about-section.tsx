import { Leaf, Award, Flame } from 'lucide-react'

const highlights = [
  { icon: Leaf, title: '100% Pure Veg', text: 'A sacred no-onion, no-garlic kitchen honoured by tradition.' },
  { icon: Flame, title: 'Handcrafted Spices', text: 'Every masala roasted and ground fresh in our kitchen daily.' },
  { icon: Award, title: 'Award-Winning', text: 'Celebrated as Mehsana\u2019s finest fine-dining experience.' },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-burgundy py-20 text-cream md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-gold/30">
            <img
              src="/images/platter.png"
              alt="Signature Spice Garden royal thali platter"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-gold/40 bg-cream px-6 py-4 text-center shadow-xl sm:block">
            <p className="font-serif text-3xl font-bold text-burgundy">25+</p>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Years of flavour</p>
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Our Story
          </span>
          <h2 className="mt-3 text-balance font-serif text-4xl font-bold md:text-5xl">
            Rooted in Gujarat, Refined for the Connoisseur
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-cream/80">
            Spice Garden began as a humble family kitchen in the heart of Mehsana, where
            recipes were passed down through generations like treasured heirlooms. Today,
            we blend that soulful heritage with the precision of modern fine dining.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-cream/80">
            From slow-simmered dals to saffron-kissed desserts, every plate is a tribute to
            the richness of pure vegetarian cuisine &mdash; served in an atmosphere of quiet
            elegance and warm Gujarati hospitality.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="text-center sm:text-left">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold sm:mx-0">
                  <h.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg font-bold text-cream">{h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/70">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
