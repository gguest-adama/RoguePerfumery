import Link from 'next/link'
import { getActiveBanner } from '@/lib/sanity/queries'

export async function AnnouncementBanner() {
  const banner = await getActiveBanner()
  if (!banner) return null

  const content = (
    <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[var(--color-bg)] py-2.5 px-4 text-center">
      {banner.message}
    </p>
  )

  return (
    <div
      className="relative z-[100] w-full"
      style={{ backgroundColor: 'var(--color-gold)' }}
    >
      {banner.link ? (
        <Link href={banner.link} className="block hover:opacity-90 transition-opacity">
          {content}
        </Link>
      ) : (
        content
      )}
    </div>
  )
}
