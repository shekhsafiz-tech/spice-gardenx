import { MapPin, Phone, Clock } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/20 bg-burgundy py-14 text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-serif text-2xl font-bold">
            Spice <span className="text-gold">Garden</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
            Pure vegetarian fine dining in the heart of Mehsana, Gujarat. A tribute to
            heritage, flavour and hospitality.
          </p>
        </div>

        <div className="space-y-3 text-sm text-cream/80">
          <p className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            Radhanpur Road, Mehsana, Gujarat 384002
          </p>
          <p className="flex items-center gap-3">
            <Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            +91 98765 43210
          </p>
          <p className="flex items-center gap-3">
            <Clock className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            Open Daily &middot; 11:00 AM &ndash; 11:00 PM
          </p>
        </div>

        <div className="text-sm text-cream/80">
          <p className="font-serif text-lg font-semibold text-cream">Explore</p>
          <ul className="mt-3 space-y-2">
            <li><a href="#menu" className="transition-colors hover:text-gold">Our Menu</a></li>
            <li><a href="#about" className="transition-colors hover:text-gold">Our Story</a></li>
            <li><a href="#reserve" className="transition-colors hover:text-gold">Reservations</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-gold/15 px-4 pt-6 text-center text-xs text-cream/50 md:px-6">
        &copy; {new Date().getFullYear()} Spice Garden, Mehsana. All rights reserved.
      </div>
    </footer>
  )
}
