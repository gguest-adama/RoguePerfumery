'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { NAV_LINKS } from './Header'

interface NavOverlayProps {
  open: boolean
  onClose: () => void
}

export function NavOverlay({ open, onClose }: NavOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLUListElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const overlay = overlayRef.current
    const links = linksRef.current
    if (!overlay || !links) return

    gsap.set(overlay, { y: '-100%' })
    gsap.set(links.children, { opacity: 0, y: 40 })
  }, [])

  useEffect(() => {
    const overlay = overlayRef.current
    const links = linksRef.current
    if (!overlay || !links) return

    if (tlRef.current) tlRef.current.kill()

    const tl = gsap.timeline()
    tlRef.current = tl

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (open) {
      if (reducedMotion) {
        tl.set(overlay, { y: 0, opacity: 1 })
          .set(links.children, { opacity: 1, y: 0 })
      } else {
        tl.to(overlay, {
          y: 0,
          duration: 0.7,
          ease: 'power3.inOut',
        }).to(
          links.children,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power3.out',
          },
          '-=0.3'
        )
      }
    } else {
      if (reducedMotion) {
        tl.set(links.children, { opacity: 0 })
          .set(overlay, { y: '-100%' })
      } else {
        tl.to(links.children, {
          opacity: 0,
          y: 20,
          duration: 0.3,
          stagger: 0.03,
          ease: 'power2.in',
        }).to(
          overlay,
          {
            y: '-100%',
            duration: 0.6,
            ease: 'power3.inOut',
          },
          '-=0.1'
        )
      }
    }

    return () => {
      tl.kill()
    }
  }, [open])

  return (
    <div
      ref={overlayRef}
      className="
        fixed inset-0 z-[60]
        bg-[var(--color-bg)]
        flex flex-col
      "
      aria-modal="true"
      aria-label="Navigation menu"
      role="dialog"
      style={{ visibility: open ? 'visible' : 'hidden' }}
    >
      {/* Close button */}
      <div className="flex items-center justify-between px-6 md:px-10 py-5">
        <Link
          href="/"
          onClick={onClose}
          className="text-[var(--color-text)] text-xs uppercase tracking-[0.25em] font-medium"
        >
          Rogue Perfumery
        </Link>
        <button
          onClick={onClose}
          className="
            text-[var(--color-muted)] hover:text-[var(--color-text)]
            transition-colors duration-200 cursor-pointer
            text-xs uppercase tracking-[0.18em]
          "
          aria-label="Close navigation"
        >
          Close
        </button>
      </div>

      {/* Grain overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/images/grain.png')",
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          opacity: 0.03,
        }}
      />

      {/* Nav links */}
      <nav
        className="flex-1 flex items-center px-6 md:px-16 lg:px-24"
        aria-label="Main navigation"
      >
        <ul ref={linksRef} className="space-y-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className="
                  block font-display font-light
                  text-[clamp(2.5rem,6vw,5rem)]
                  leading-tight tracking-[-0.02em]
                  text-[var(--color-text)]/80
                  hover:text-[var(--color-gold)]
                  transition-colors duration-300
                "
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom bar */}
      <div className="px-6 md:px-10 py-6 border-t border-[var(--color-border)] flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
          Stand apart.
        </p>
        <div className="flex gap-6">
          <Link
            href="/search"
            onClick={onClose}
            className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors"
          >
            Search
          </Link>
        </div>
      </div>
    </div>
  )
}
