'use client'

import React, { useRef, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

gsap.registerPlugin(ScrollTrigger, SplitText)

interface HeroProps {
  heading?: string
  subheading?: string
  ctaText?: string
  ctaLink?: string
  imageSrc?: string
  imageAlt?: string
}

export function Hero({
  heading = 'Presence\nOver Trends.',
  subheading = 'Small-batch fragrances for those who know the difference.',
  ctaText = 'Enter the Collection',
  ctaLink = '/collections/current-collection',
  imageSrc,
  imageAlt = 'Rogue Perfumery',
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const heading = headingRef.current
    const sub = subRef.current
    const cta = ctaRef.current
    const img = imgRef.current
    if (!heading || !sub || !cta) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) return

    const split = new SplitText(heading, { type: 'lines' })
    gsap.set(split.lines, { opacity: 0, y: 70, clipPath: 'inset(0 0 100% 0)' })
    gsap.set([sub, cta], { opacity: 0, y: 20 })

    const tl = gsap.timeline({ delay: 0.3 })
    tl.to(split.lines, {
      opacity: 1,
      y: 0,
      clipPath: 'inset(0 0 0% 0)',
      duration: 1.2,
      stagger: 0.12,
      ease: 'power3.out',
    })
      .to(sub, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to(cta, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')

    // Parallax on image
    if (img) {
      gsap.to(img, {
        y: '-15%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    return () => {
      tl.kill()
      split.revert()
    }
  }, [])

  const handleScroll = () => {
    const next = document.getElementById('collection-strip')
    if (next) {
      next.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[100dvh] min-h-[600px] flex items-end overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image */}
      <div ref={imgRef} className="absolute inset-0 scale-[1.15] origin-center">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            priority
            quality={90}
          />
        ) : (
          /* Placeholder gradient when no image is set */
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(165deg, #1a1612 0%, #0d0b09 40%, #141210 70%, #1a1014 100%)',
            }}
          />
        )}
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(13,11,9,0.95) 0%, rgba(13,11,9,0.4) 50%, rgba(13,11,9,0.2) 100%)',
          }}
        />
      </div>

      <GrainOverlay opacity={0.05} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-16 md:pb-24">
        <div className="max-w-3xl">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-6 font-medium">
            Rogue Perfumery
          </p>
          <h1
            ref={headingRef}
            className="font-display font-light leading-[0.95] tracking-[-0.02em] text-[var(--color-text)] mb-6 whitespace-pre-line"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}
          >
            {heading}
          </h1>
          <p
            ref={subRef}
            className="text-[var(--color-muted)] max-w-md leading-relaxed mb-10"
            style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
          >
            {subheading}
          </p>
          <a
            ref={ctaRef}
            href={ctaLink}
            className="
              inline-flex items-center gap-4
              text-xs uppercase tracking-[0.22em] font-medium
              text-[var(--color-text)] hover:text-[var(--color-gold)]
              transition-colors duration-300
              group
            "
          >
            <span>{ctaText}</span>
            <span className="block w-12 h-px bg-current transition-all duration-500 group-hover:w-20" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScroll}
        className="
          absolute bottom-8 right-6 md:right-10
          flex flex-col items-center gap-2
          text-[9px] uppercase tracking-[0.22em] text-[var(--color-muted)]
          hover:text-[var(--color-gold)] transition-colors duration-300
          z-10 cursor-pointer
        "
        aria-label="Scroll to collection"
      >
        <span>Scroll</span>
        <span className="block w-px h-8 bg-current" aria-hidden="true" />
      </button>
    </section>
  )
}
