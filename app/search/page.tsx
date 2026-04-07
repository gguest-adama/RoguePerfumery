import type { Metadata } from 'next'
import { SearchInterface } from './SearchInterface'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

export const metadata: Metadata = {
  title: 'Search',
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <GrainOverlay opacity={0.04} />
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-32">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-8 font-medium">
          Search
        </p>
        <SearchInterface />
      </div>
    </div>
  )
}
