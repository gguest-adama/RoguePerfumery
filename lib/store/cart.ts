'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ShopifyCart, CartLine } from '@/lib/shopify/types'
import {
  createCart,
  getCart,
  addCartLines,
  updateCartLines,
  removeCartLines,
} from '@/lib/shopify/queries'

interface CartStore {
  cartId: string | null
  cart: ShopifyCart | null
  open: boolean
  loading: boolean

  setOpen: (open: boolean) => void
  toggleOpen: () => void
  hydrateCart: () => Promise<void>
  addItem: (merchandiseId: string, quantity?: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
  updateQuantity: (lineId: string, quantity: number) => Promise<void>
  clearCart: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cartId: null,
      cart: null,
      open: false,
      loading: false,

      setOpen: (open) => set({ open }),
      toggleOpen: () => set((s) => ({ open: !s.open })),

      hydrateCart: async () => {
        const { cartId } = get()
        if (!cartId) return
        try {
          const cart = await getCart(cartId)
          if (cart) {
            set({ cart })
          } else {
            set({ cartId: null, cart: null })
          }
        } catch {
          set({ cartId: null, cart: null })
        }
      },

      addItem: async (merchandiseId, quantity = 1) => {
        set({ loading: true })
        try {
          const { cartId } = get()
          let cart: ShopifyCart | null = null

          if (!cartId) {
            cart = await createCart([{ merchandiseId, quantity }])
          } else {
            cart = await addCartLines(cartId, [{ merchandiseId, quantity }])
          }

          if (cart) {
            set({ cart, cartId: cart.id, open: true })
          }
        } catch (e) {
          console.error('[Cart] addItem failed:', e)
        } finally {
          set({ loading: false })
        }
      },

      removeItem: async (lineId) => {
        set({ loading: true })
        try {
          const { cartId } = get()
          if (!cartId) return
          const cart = await removeCartLines(cartId, [lineId])
          if (cart) set({ cart })
        } catch (e) {
          console.error('[Cart] removeItem failed:', e)
        } finally {
          set({ loading: false })
        }
      },

      updateQuantity: async (lineId, quantity) => {
        if (quantity < 1) {
          get().removeItem(lineId)
          return
        }
        set({ loading: true })
        try {
          const { cartId } = get()
          if (!cartId) return
          const cart = await updateCartLines(cartId, [{ id: lineId, quantity }])
          if (cart) set({ cart })
        } catch (e) {
          console.error('[Cart] updateQuantity failed:', e)
        } finally {
          set({ loading: false })
        }
      },

      clearCart: () => set({ cartId: null, cart: null }),
    }),
    {
      name: 'rogue-cart',
      partialize: (state) => ({ cartId: state.cartId }),
    }
  )
)

export function useCartLines(): CartLine[] {
  return useCartStore((s) => s.cart?.lines.nodes ?? [])
}

export function useCartCount(): number {
  return useCartStore((s) => s.cart?.totalQuantity ?? 0)
}
