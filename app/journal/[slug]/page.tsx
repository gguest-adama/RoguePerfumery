import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getJournalPostBySlug } from '@/lib/sanity/queries'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

export const revalidate = 3600

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getJournalPostBySlug(slug)
  if (!post) return { title: 'Post Not Found' }

  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function JournalPostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getJournalPostBySlug(slug)

  if (!post) notFound()

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <GrainOverlay opacity={0.04} />

      <article className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-32">
        {/* Back link */}
        <Link
          href="/journal"
          className="
            inline-flex items-center gap-3 mb-12
            text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]
            hover:text-[var(--color-gold)] transition-colors group
          "
        >
          <span className="block w-6 h-px bg-current transition-all duration-300 group-hover:w-10" aria-hidden="true" />
          <span>Journal</span>
        </Link>

        {/* Header */}
        <div className="max-w-2xl mb-16">
          {post.category && (
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)] mb-6 font-medium">
              {post.category}
            </p>
          )}
          <h1
            className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] mb-6"
            style={{ fontSize: 'clamp(2rem, 4vw, 4rem)', lineHeight: '1.05' }}
          >
            {post.title}
          </h1>
          {post.excerpt && (
            <p
              className="font-display font-light italic text-[var(--color-muted)]"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.4rem)' }}
            >
              {post.excerpt}
            </p>
          )}
          <p className="mt-6 text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]/60">
            {new Date(post.publishedAt || post._createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        <div
          className="h-px bg-[var(--color-border)] mb-16 max-w-2xl"
          aria-hidden="true"
        />

        {/* Body — Portable Text rendered as placeholder until @portabletext/react is wired up */}
        <div className="max-w-2xl prose prose-invert prose-lg
          [&_p]:text-[var(--color-muted)] [&_p]:leading-[1.85]
          [&_h2]:font-display [&_h2]:font-light [&_h2]:text-[var(--color-text)]
          [&_blockquote]:font-display [&_blockquote]:font-light [&_blockquote]:italic
          [&_blockquote]:text-[var(--color-text)]/80 [&_blockquote]:border-l
          [&_blockquote]:border-[var(--color-gold)] [&_blockquote]:pl-5
        ">
          <p>
            {post.excerpt}
          </p>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]/50 mt-16">
            Full article body requires @portabletext/react — install and wire up Portable Text rendering here.
          </p>
        </div>
      </article>
    </div>
  )
}
