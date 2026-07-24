'use client'

import { Plus, Check } from 'lucide-react'
import { useState } from 'react'
import { menuItems } from '@/lib/menu-data'

function MenuCard({ item, onAdd }: { item: (typeof menuItems)[number]; onAdd: () => void }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAdd()
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image || '/placeholder.svg'}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-burgundy/90 px-3 py-1 text-xs font-medium uppercase tracking-wide text-cream">
          {item.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-bold text-burgundy">{item.name}</h3>
          <span className="whitespace-nowrap font-serif text-lg font-bold text-gold">
            {'\u20B9'}
            {item.price}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        <button
          type="button"
          onClick={handleAdd}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-gold hover:text-gold-foreground"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" /> Added
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" /> Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export function MenuSection({ onAddToCart }: { onAddToCart: () => void }) {
  return (
    <section id="menu" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Our Signatures
          </span>
          <h2 className="mt-3 text-balance font-serif text-4xl font-bold text-burgundy md:text-5xl">
            A Menu Crafted with Devotion
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Each dish is prepared with hand-ground spices, seasonal produce and the
            timeless techniques of Gujarati and North Indian kitchens.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  )
}
