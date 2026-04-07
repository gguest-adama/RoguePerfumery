'use client'

import React, { useRef, useEffect } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

gsap.registerPlugin(ScrollTrigger)

export function VaultTeaser() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const content = contentRef.current
    if (!content || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const children = content.querySelectorAll<HTMLElement>('[data-reveal]')
    gsap.set(children, { opacity: 0, y: 30 })

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        })
      },
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 overflow-hidden"
      style={{ backgroundColor: 'var(--color-vault)' }}
    >
      <GrainOverlay opacity={0.07} />

      {/* Decorative border top */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #8b263540, transparent)' }}
        aria-hidden="true"
      />

      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16"
      >
        <div className="max-w-2xl">
          <p
            data-reveal
            className="text-[10px] uppercase tracking-[0.25em] font-medium mb-8"
            style={{ color: 'var(--color-vault-accent)' }}
          >
            Discontinued Batches
          </p>

          <h2
            data-reveal
            className="font-display font-light leading-tight tracking-[-0.02em] text-[var(--color-text)] mb-8"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
          >
            The Vault.
          </h2>

          <p
            data-reveal
            className="text-[var(--color-muted)] leading-relaxed mb-12 max-w-lg"
            style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
          >
            No reformulations. No re-bottles. These are the final runs — numbered, documented, and beyond recall. The Vault is where batches retire, not disappear.
          </p>

          <Link
            data-reveal
            href="/the-vault"
            className="
              inline-flex items-center gap-4
              text-xs uppercase tracking-[0.2em] font-medium
              transition-colors duration-300 group
            "
            style={{ color: 'var(--color-vault-accent)' }}
          >
            <span>Enter the Vault</span>
            <span
              className="block h-px bg-current transition-all duration-500 group-hover:w-20"
              style={{ width: '3rem' }}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Decorative border bottom */}
      <div
        className="absolute bottom-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #8b263540, transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
