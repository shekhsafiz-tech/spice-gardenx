'use client'

import { useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { MenuSection } from '@/components/menu-section'
import { AboutSection } from '@/components/about-section'
import { ReservationSection } from '@/components/reservation-section'
import { FloatingContact } from '@/components/floating-contact'
import { SiteFooter } from '@/components/site-footer'

// 👇 Import animation components
import { ParticlesBackground } from '@/components/animations/particles-background'
import { SoundEffects } from '@/components/animations/sound-effects'
import { RevealOnScroll } from '@/components/animations/reveal-on-scroll'

export default function Page() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden border-8 border-red-500">
      {/* ✨ Animations */}
      <ParticlesBackground />
      <SoundEffects />

      <SiteHeader cartCount={cartCount} />
      
      <HeroSection />

      {/* Sections with scroll animations */}
      <RevealOnScroll direction="up">
        <MenuSection onAddToCart={() => setCartCount((c) => c + 1)} />
      </RevealOnScroll>

      <RevealOnScroll direction="right" delay={0.2}>
        <AboutSection />
      </RevealOnScroll>

      <RevealOnScroll direction="up" delay={0.2}>
        <ReservationSection />
      </RevealOnScroll>

      <SiteFooter />
      <FloatingContact />
    </main>
  )
}