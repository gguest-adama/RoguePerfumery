'use client'

import React, { useRef, useEffect } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

gsap.registerPlugin(ScrollTrigger)

export function DiscoveryCTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const children = section.querySelectorAll<HTMLElement>('[data-reveal]')
    gsap.set(children, { opacity: 0, y: 25 })

    ScrollTrigger.create({
      trigger: section,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
        })
      },
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--color-bg) 0%, var(--color-surface) 100%)' }}
    >
      <GrainOverlay opacity={0.04} />
      <div
        className="absolute top-0 inset-x-0 h-px bg-[var(--color-border)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 text-center">
        <p
          data-reveal
          className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] font-medium mb-6"
        >
          Not Sure Where to Start?
        </p>

        <h2
          data-reveal
          className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] mb-6"
          style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)' }}
        >
          The Discovery Set.
        </h2>

        <p
          data-reveal
          className="text-[var(--color-muted)] max-w-xl mx-auto leading-relaxed mb-10"
          style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
        >
          Sample the full range before committing. A curated selection of hand-poured samples — enough to know what speaks to you.
        </p>

        <Link
          data-reveal
          href="/discovery"
          className="
            inline-flex items-center gap-4
            bg-transparent border border-[var(--color-gold)]/40
            text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-bg)]
            px-10 py-4 text-xs uppercase tracking-[0.2em] font-medium
            transition-all duration-400
          "
        >
          Explore Discovery Sets
        </Link>
      </div>
    </section>
  )
}
