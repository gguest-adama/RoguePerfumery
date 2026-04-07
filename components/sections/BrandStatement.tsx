'use client'

import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

gsap.registerPlugin(ScrollTrigger, SplitText)

interface BrandStatementProps {
  quote?: string
  attribution?: string
}

export function BrandStatement({
  quote = 'I cook with the same hands I blend with. No shortcuts. No reformulations. When a batch is gone, it\'s gone — and it will never be the same again.',
  attribution = '— Manuel Cross',
}: BrandStatementProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const quoteRef = useRef<HTMLQuoteElement>(null)
  const attrRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const quote = quoteRef.current
    const attr = attrRef.current
    if (!quote || !attr) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const split = new SplitText(quote, { type: 'lines' })
    gsap.set(split.lines, { opacity: 0, y: 50 })
    gsap.set(attr, { opacity: 0 })

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.to(split.lines, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: 'power3.out',
        })
        gsap.to(attr, {
          opacity: 1,
          duration: 0.8,
          delay: 0.8,
          ease: 'power2.out',
        })
      },
    })

    return () => {
      split.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <GrainOverlay opacity={0.04} />

      {/* Decorative rule */}
      <div className="absolute top-0 left-6 md:left-10 lg:left-16 right-6 md:right-10 lg:right-16 h-px bg-[var(--color-border)]" aria-hidden="true" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="max-w-4xl">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-12 font-medium">
            The Philosophy
          </p>
          <blockquote
            ref={quoteRef}
            className="font-display font-light text-[var(--color-text)] leading-[1.15] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)' }}
          >
            {quote}
          </blockquote>
          <p
            ref={attrRef}
            className="mt-8 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]"
          >
            {attribution}
          </p>
        </div>
      </div>

      {/* Decorative rule bottom */}
      <div className="absolute bottom-0 left-6 md:left-10 lg:left-16 right-6 md:right-10 lg:right-16 h-px bg-[var(--color-border)]" aria-hidden="true" />
    </section>
  )
}
