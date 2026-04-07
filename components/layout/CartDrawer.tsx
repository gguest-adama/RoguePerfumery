'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { useCartStore, useCartLines } from '@/lib/store/cart'
import { formatPrice } from '@/lib/shopify/queries'

export function CartDrawer() {
  const { open, setOpen, cart, loading, removeItem, updateQuantity } = useCartStore()
  const lines = useCartLines()
  const drawerRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const drawer = drawerRef.current
    const backdrop = backdropRef.current
    if (!drawer || !backdrop) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (open) {
      document.body.style.overflow = 'hidden'
      if (reducedMotion) {
        gsap.set(drawer, { x: 0 })
        gsap.set(backdrop, { opacity: 1 })
      } else {
        gsap.to(drawer, { x: 0, duration: 0.5, ease: 'power3.out' })
        gsap.to(backdrop, { opacity: 1, duration: 0.3, ease: 'power2.out' })
      }
    } else {
      document.body.style.overflow = ''
      if (reducedMotion) {
        gsap.set(drawer, { x: '100%' })
        gsap.set(backdrop, { opacity: 0 })
      } else {
        gsap.to(drawer, { x: '100%', duration: 0.45, ease: 'power3.in' })
        gsap.to(backdrop, { opacity: 0, duration: 0.3, ease: 'power2.in' })
      }
    }
  }, [open])

  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <>
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={() => setOpen(false)}
        className="
          fixed inset-0 z-[70]
          bg-[var(--color-bg)]/60 backdrop-blur-sm
          pointer-events-none opacity-0
        "
        style={{ pointerEvents: open ? 'auto' : 'none' }}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="
          fixed top-0 right-0 bottom-0 z-[80]
          w-full md:w-[420px]
          bg-[var(--color-surface)]
          border-l border-[var(--color-border)]
          flex flex-col
          translate-x-full
        "
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
          <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-[var(--color-muted)]">
            Your Cart
            {cart?.totalQuantity ? (
              <span className="ml-2 text-[var(--color-gold)]">({cart.totalQuantity})</span>
            ) : null}
          </h2>
          <button
            onClick={() => setOpen(false)}
            className="text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Lines */}
        <div className="flex-1 overflow-y-auto">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <p className="text-[var(--color-muted)] text-sm">Your cart is empty.</p>
              <Link
                href="/collections/current-collection"
                onClick={() => setOpen(false)}
                className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold)] hover:text-[var(--color-gold-light)] transition-colors"
              >
                Explore the Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 p-5">
                  {/* Image */}
                  <div className="w-16 h-20 bg-[var(--color-bg)] flex-shrink-0 relative overflow-hidden">
                    {line.merchandise.product.featuredImage ? (
                      <Image
                        src={line.merchandise.product.featuredImage.url}
                        alt={line.merchandise.product.featuredImage.altText || line.merchandise.product.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[var(--color-border)]" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col gap-1">
                    <Link
                      href={`/products/${line.merchandise.product.handle}`}
                      onClick={() => setOpen(false)}
                      className="text-sm font-display font-light text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors leading-snug"
                    >
                      {line.merchandise.product.title}
                    </Link>
                    {line.merchandise.selectedOptions.filter(o => o.name !== 'Title').map((opt) => (
                      <p key={opt.name} className="text-[10px] uppercase tracking-[0.12em] text-[var(--color-muted)]">
                        {opt.name}: {opt.value}
                      </p>
                    ))}
                    <div className="flex items-center justify-between mt-auto pt-2">
                      {/* Quantity */}
                      <div className="flex items-center gap-3 border border-[var(--color-border)]">
                        <button
                          onClick={() => updateQuantity(line.id, line.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors text-sm cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="text-xs text-[var(--color-text)] min-w-[1rem] text-center">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(line.id, line.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors text-sm cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      {/* Price */}
                      <span className="text-xs text-[var(--color-text)] font-medium">
                        {formatPrice(line.cost.totalAmount.amount, line.cost.totalAmount.currencyCode)}
                      </span>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(line.id)}
                    className="text-[var(--color-muted)] hover:text-[var(--color-vault-accent)] transition-colors self-start mt-0.5 cursor-pointer"
                    aria-label={`Remove ${line.merchandise.product.title}`}
                  >
                    <CloseIcon size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && cart && (
          <div className="border-t border-[var(--color-border)] p-6 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">Subtotal</span>
              <span className="font-display text-lg font-light text-[var(--color-text)]">
                {formatPrice(
                  cart.cost.subtotalAmount.amount,
                  cart.cost.subtotalAmount.currencyCode
                )}
              </span>
            </div>
            <p className="text-[10px] text-[var(--color-muted)] tracking-[0.1em]">
              Shipping & taxes calculated at checkout.
            </p>
            <a
              href={cart.checkoutUrl}
              className="
                block w-full text-center
                bg-[var(--color-gold)] text-[var(--color-bg)]
                py-4 text-xs uppercase tracking-[0.2em] font-medium
                hover:bg-[var(--color-gold-light)]
                transition-colors duration-300
              "
            >
              {loading ? 'Updating…' : 'Proceed to Checkout'}
            </a>
            <button
              onClick={() => setOpen(false)}
              className="block w-full text-center text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}

function CloseIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}
