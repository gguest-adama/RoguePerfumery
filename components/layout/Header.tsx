'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCartStore, useCartCount } from '@/lib/store/cart'
import { NavOverlay } from './NavOverlay'

gsap.registerPlugin(ScrollTrigger)

export function Header() {
  const [navOpen, setNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const slimHeaderRef = useRef<HTMLDivElement>(null)
  const { setOpen } = useCartStore()
  const cartCount = useCartCount()

  useEffect(() => {
    const slim = slimHeaderRef.current
    if (!slim) return

    gsap.set(slim, { opacity: 0 })

    ScrollTrigger.create({
      start: 'top -80px',
      onEnter: () => {
        setScrolled(true)
        gsap.to(slim, { opacity: 1, duration: 0.4, ease: 'power2.out' })
      },
      onLeaveBack: () => {
        setScrolled(false)
        gsap.to(slim, { opacity: 0, duration: 0.4, ease: 'power2.out' })
      },
    })
  }, [])

  useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [navOpen])

  return (
    <>
      {/* Minimal fixed wordmark + hamburger (always visible) */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 mix-blend-normal">
        <div className="flex items-center justify-between px-6 md:px-10 py-5">
          {/* Wordmark */}
          <Link
            href="/"
            className="
              text-[var(--color-text)] text-xs uppercase tracking-[0.25em]
              font-[var(--font-ui)] font-medium
              hover:text-[var(--color-gold)] transition-colors duration-300
            "
            aria-label="Rogue Perfumery — Home"
          >
            Rogue Perfumery
          </Link>

          {/* Right controls */}
          <div className="flex items-center gap-5">
            {/* Cart */}
            <button
              onClick={() => setOpen(true)}
              className="
                relative text-[var(--color-muted)] hover:text-[var(--color-text)]
                transition-colors duration-200 cursor-pointer
              "
              aria-label={`Open cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            >
              <CartIcon />
              {cartCount > 0 && (
                <span
                  className="
                    absolute -top-1.5 -right-1.5
                    bg-[var(--color-gold)] text-[var(--color-bg)]
                    text-[9px] font-bold w-4 h-4 rounded-full
                    flex items-center justify-center leading-none
                  "
                  aria-live="polite"
                  aria-label={`${cartCount} items in cart`}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setNavOpen(true)}
              className="
                text-[var(--color-muted)] hover:text-[var(--color-text)]
                transition-colors duration-200 cursor-pointer
                flex flex-col gap-[5px] w-6
              "
              aria-label="Open navigation"
              aria-expanded={navOpen}
            >
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-4 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Slim persistent header — fades in on scroll */}
      <div
        ref={slimHeaderRef}
        className="
          fixed top-0 left-0 right-0 z-40
          bg-[var(--color-bg)]/90 backdrop-blur-sm
          border-b border-[var(--color-border)]
          px-6 md:px-10 py-4
          flex items-center justify-between
          pointer-events-none
        "
        aria-hidden={!scrolled}
        style={{ pointerEvents: scrolled ? 'auto' : 'none' }}
      >
        <Link
          href="/"
          className="text-[var(--color-text)] text-xs uppercase tracking-[0.25em] font-medium"
        >
          Rogue Perfumery
        </Link>
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.slice(0, 4).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="
                text-[10px] uppercase tracking-[0.18em] font-medium
                text-[var(--color-muted)] hover:text-[var(--color-gold)]
                transition-colors duration-200
              "
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setOpen(true)}
          className="relative text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
          aria-label="Open cart"
        >
          <CartIcon />
          {cartCount > 0 && (
            <span
              className="
                absolute -top-1.5 -right-1.5
                bg-[var(--color-gold)] text-[var(--color-bg)]
                text-[9px] font-bold w-4 h-4 rounded-full
                flex items-center justify-center
              "
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <NavOverlay open={navOpen} onClose={() => setNavOpen(false)} />
    </>
  )
}

export const NAV_LINKS = [
  { href: '/collections/current-collection', label: 'Collection' },
  { href: '/the-vault', label: 'The Vault' },
  { href: '/reserve', label: 'Reserve' },
  { href: '/discovery', label: 'Discovery' },
  { href: '/about', label: 'The Perfumer' },
  { href: '/journal', label: 'Journal' },
  { href: '/retailers', label: 'Retailers' },
]

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M1 1h2.5l1.5 9h9l1.5-7H4.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="15" r="1" fill="currentColor" />
      <circle cx="13" cy="15" r="1" fill="currentColor" />
    </svg>
  )
}
