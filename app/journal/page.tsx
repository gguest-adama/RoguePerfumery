import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getJournalPosts } from '@/lib/sanity/queries'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { ScrollFade } from '@/components/animations/ScrollFade'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Notes on fragrance, craft, and the making of Rogue Perfumery.',
}

export const revalidate = 3600

export default async function JournalPage() {
  const posts = await getJournalPosts(12)

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <GrainOverlay opacity={0.04} />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-20">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-8 font-medium">
          Rogue Perfumery
        </p>
        <h1
          className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] mb-4"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', lineHeight: '1.0' }}
        >
          Journal.
        </h1>
        <p className="text-[var(--color-muted)] text-sm">
          Notes on fragrance, ingredients, and the thinking behind the work.
        </p>
      </div>

      <div className="h-px mx-6 md:mx-10 lg:mx-16 bg-[var(--color-border)] mb-16" aria-hidden="true" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-32">
        {posts.length === 0 ? (
          <p className="text-[var(--color-muted)] text-sm">No posts yet. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {posts.map((post, i) => (
              <ScrollFade key={post._id} as="article" delay={i * 0.05}>
                <Link href={`/journal/${post.slug.current}`} className="group block">
                  {/* Image */}
                  <div className="aspect-[4/3] bg-[var(--color-surface)] overflow-hidden mb-5 relative">
                    <div className="w-full h-full bg-[var(--color-border)]" />
                  </div>

                  {/* Meta */}
                  <div className="space-y-2">
                    {post.category && (
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-gold)]">
                        {post.category}
                      </p>
                    )}
                    <h2
                      className="font-display font-light text-[var(--color-text)] leading-snug group-hover:text-[var(--color-gold)] transition-colors"
                      style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
                    >
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--color-muted)]/60">
                      {new Date(post.publishedAt || post._createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </Link>
              </ScrollFade>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
