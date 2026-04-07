'use client'

import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export function VaultPageHeader() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const heading = headingRef.current
    const body = bodyRef.current
    if (!heading || !body) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const split = new SplitText(heading, { type: 'chars' })
    gsap.set(split.chars, { opacity: 0, y: 40 })
    gsap.set(body.children, { opacity: 0, y: 20 })

    const tl = gsap.timeline({ delay: 0.2 })
    tl.to(split.chars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.025,
      ease: 'power3.out',
    }).to(
      body.children,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      },
      '-=0.3'
    )

    return () => {
      tl.kill()
      split.revert()
    }
  }, [])

  return (
    <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-16">
      <p
        className="text-[10px] uppercase tracking-[0.3em] font-medium mb-8"
        style={{ color: 'var(--color-vault-accent)' }}
      >
        Rogue Perfumery — Archive
      </p>

      <h1
        ref={headingRef}
        className="font-display font-light tracking-[-0.03em] text-[var(--color-text)] mb-8"
        style={{ fontSize: 'clamp(4rem, 10vw, 10rem)', lineHeight: '0.9' }}
      >
        The Vault.
      </h1>

      <div ref={bodyRef} className="space-y-4 max-w-lg">
        <p
          className="leading-relaxed"
          style={{
            fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
            color: 'var(--color-muted)',
          }}
        >
          No reformulations. No re-bottles. The final run of each batch has run its course.
        </p>
        <p
          className="text-[10px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--color-vault-accent)' }}
        >
          When a batch is gone, it is gone.
        </p>
      </div>
    </div>
  )
}
