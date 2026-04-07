'use client'

import React, { useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface MeetThePerfumerProps {
  imageSrc?: string
  imageAlt?: string
}

export function MeetThePerfumer({
  imageSrc,
  imageAlt = 'Manuel Cross — Rogue Perfumery',
}: MeetThePerfumerProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const img = imgRef.current
    const content = contentRef.current
    if (!img || !content) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const children = content.querySelectorAll<HTMLElement>('[data-reveal]')

    gsap.set(img, { opacity: 0, x: -30 })
    gsap.set(children, { opacity: 0, y: 30 })

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(img, { opacity: 1, x: 0, duration: 1.0, ease: 'power3.out' })
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          delay: 0.2,
          ease: 'power3.out',
        })
      },
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
        {/* Portrait */}
        <div ref={imgRef} className="relative">
          <div className="aspect-[3/4] bg-[var(--color-surface)] overflow-hidden">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
              />
            ) : (
              <div
                className="w-full h-full"
                style={{
                  background: 'linear-gradient(165deg, #1a1612 0%, #0d0b09 100%)',
                }}
              />
            )}
          </div>
          {/* Caption */}
          <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
            Manuel Cross — Perfumer, New Orleans
          </p>
        </div>

        {/* Content */}
        <div ref={contentRef} className="flex flex-col gap-6 pt-0 md:pt-10">
          <p data-reveal className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-gold)] font-medium">
            The Perfumer
          </p>

          <h2
            data-reveal
            className="font-display font-light leading-tight tracking-[-0.02em] text-[var(--color-text)]"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            From the<br />kitchen to<br />the organ.
          </h2>

          <div data-reveal className="space-y-4">
            <p className="text-[var(--color-muted)] leading-relaxed text-sm">
              Manuel Cross spent 25 years as a professional chef before fragrance claimed him. Where others rely on calculators and compliance, he relies on memory, instinct, and the same obsessive refinement he brought to his kitchens.
            </p>
            <p className="text-[var(--color-muted)] leading-relaxed text-sm">
              Self-taught since 2007, Rogue Perfumery operates outside the boundaries of IFRA restrictions, EU guidelines, and market trends. The perfumes are made to smell like something real.
            </p>
          </div>

          <blockquote
            data-reveal
            className="font-display font-light italic text-[var(--color-text)]/80 border-l border-[var(--color-gold)] pl-5"
            style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
          >
            "I don't make perfumes for a demographic. I make them because they had to exist."
          </blockquote>

          <Link
            data-reveal
            href="/about"
            className="
              inline-flex items-center gap-3 self-start
              text-[10px] uppercase tracking-[0.2em] font-medium
              text-[var(--color-gold)] hover:text-[var(--color-gold-light)]
              transition-colors duration-300 group
            "
          >
            <span>Read his story</span>
            <span className="block w-8 h-px bg-current transition-all duration-300 group-hover:w-12" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
