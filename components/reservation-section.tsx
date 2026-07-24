'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, X, User, Phone, Calendar, Clock, Users } from 'lucide-react'

type FormState = {
  name: string
  phone: string
  date: string
  time: string
  guests: string
}

const initialState: FormState = { name: '', phone: '', date: '', time: '', guests: '2' }

export function ReservationSection() {
  const [form, setForm] = useState<FormState>(initialState)
  const [showModal, setShowModal] = useState(false)

  const update = (key: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setForm(initialState)
  }

  const fieldClass =
    'w-full rounded-xl border border-border bg-background py-3 pl-11 pr-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/30'

  return (
    <section id="reserve" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-4 md:px-6">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Book Your Experience
          </span>
          <h2 className="mt-3 text-balance font-serif text-4xl font-bold text-burgundy md:text-5xl">
            Reserve a Table
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Secure your seat at Mehsana&apos;s most cherished vegetarian table. We&apos;ll
            confirm your reservation shortly.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-lg md:p-8"
        >
          <div className="grid gap-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                Full Name
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" aria-hidden="true" />
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" aria-hidden="true" />
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className="mb-2 block text-sm font-medium text-foreground">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" aria-hidden="true" />
                  <input
                    id="date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => update('date', e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="time" className="mb-2 block text-sm font-medium text-foreground">
                  Time
                </label>
                <div className="relative">
                  <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" aria-hidden="true" />
                  <input
                    id="time"
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => update('time', e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="guests" className="mb-2 block text-sm font-medium text-foreground">
                Number of Guests
              </label>
              <div className="relative">
                <Users className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" aria-hidden="true" />
                <select
                  id="guests"
                  required
                  value={form.guests}
                  onChange={(e) => update('guests', e.target.value)}
                  className={`${fieldClass} appearance-none`}
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={String(n)}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 rounded-full bg-gold py-3.5 text-sm font-semibold uppercase tracking-wider text-gold-foreground transition-transform hover:scale-[1.02]"
            >
              Confirm Reservation
            </button>
          </div>
        </form>
      </div>

      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-burgundy/60 backdrop-blur-sm"
            onClick={closeModal}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </div>
            <h3 id="success-title" className="font-serif text-2xl font-bold text-burgundy">
              Reservation Received!
            </h3>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              Thank you{form.name ? `, ${form.name}` : ''}. We&apos;ve reserved a table for{' '}
              {form.guests} {Number(form.guests) === 1 ? 'guest' : 'guests'}
              {form.date ? ` on ${form.date}` : ''}
              {form.time ? ` at ${form.time}` : ''}. Our team will call you shortly to
              confirm.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-6 rounded-full bg-burgundy px-8 py-3 text-sm font-semibold uppercase tracking-wider text-cream transition-colors hover:bg-gold hover:text-gold-foreground"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
