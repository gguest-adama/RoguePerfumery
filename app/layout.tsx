import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { Footer } from '@/components/layout/Footer'
import { LenisProvider } from '@/components/animations/LenisProvider'
import { CartHydration } from '@/components/layout/CartHydration'
import { AnnouncementBanner } from '@/components/layout/AnnouncementBanner'

export const metadata: Metadata = {
  title: {
    default: 'Rogue Perfumery — Handcrafted Artisan Fragrances',
    template: '%s | Rogue Perfumery',
  },
  description:
    'Small-batch artisan fragrances by Manuel Cross. No reformulations. No mass-market compromises. When a batch is gone, it\'s gone.',
  keywords: ['artisan perfume', 'handcrafted fragrance', 'small batch', 'Manuel Cross', 'Rogue Perfumery'],
  openGraph: {
    type: 'website',
    siteName: 'Rogue Perfumery',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0d0b09',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LenisProvider>
          <CartHydration />
          <AnnouncementBanner />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <CartDrawer />
        </LenisProvider>
      </body>
    </html>
  )
}
