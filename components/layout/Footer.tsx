import React from 'react'
import Link from 'next/link'
import { EmailSignup } from './EmailSignup'

const COLLECTION_LINKS = [
  { href: '/collections/current-collection', label: 'Current Collection' },
  { href: '/the-vault', label: 'The Vault' },
  { href: '/reserve', label: 'Reserve' },
  { href: '/discovery', label: 'Discovery Sets' },
]

const INFO_LINKS = [
  { href: '/about', label: 'About Manuel Cross' },
  { href: '/journal', label: 'Journal' },
  { href: '/retailers', label: 'Retailers' },
  { href: '/search', label: 'Search' },
]

export function Footer() {
  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)] mt-32 relative overflow-hidden">
      {/* Grain */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/images/grain.png')",
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          opacity: 0.035,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Main footer content */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2 space-y-6 max-w-sm">
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.25em] font-medium text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
            >
              Rogue Perfumery
            </Link>
            <blockquote className="font-display font-light text-[1.4rem] leading-snug text-[var(--color-text)]/70 italic">
              &ldquo;I make perfumes the way I cooked — with obsession, without compromise, and for people who know the difference.&rdquo;
            </blockquote>
            <p className="text-xs tracking-[0.1em] text-[var(--color-muted)]">— Manuel Cross, Perfumer</p>

            {/* Email signup */}
            <div className="pt-4 space-y-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Rare releases. Nothing else.
              </p>
              <EmailSignup />
            </div>
          </div>

          {/* Collection links */}
          <div className="space-y-5">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Collections
            </h3>
            <ul className="space-y-3">
              {COLLECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-display font-light text-[var(--color-text)]/70 hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info links */}
          <div className="space-y-5">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Information
            </h3>
            <ul className="space-y-3">
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-display font-light text-[var(--color-text)]/70 hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-[var(--color-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.12em] text-[var(--color-muted)]">
            © {new Date().getFullYear()} Rogue Perfumery. All rights reserved. Small-batch. No compromises.
          </p>
          <div className="flex gap-6">
            <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]/60">
              No reformulations. Ever.
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
