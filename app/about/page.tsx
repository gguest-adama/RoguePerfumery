import type { Metadata } from 'next'
import Image from 'next/image'
import { GrainOverlay } from '@/components/ui/GrainOverlay'
import { ScrollFade } from '@/components/animations/ScrollFade'
import { getAboutContent } from '@/lib/sanity/queries'

export const metadata: Metadata = {
  title: 'The Perfumer — Manuel Cross',
  description:
    '25 years as a chef. Self-taught perfumer since 2007. Manuel Cross makes fragrances the way he cooked — with obsession, without compromise.',
}

export const revalidate = 3600

export default async function AboutPage() {
  const content = await getAboutContent()

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <GrainOverlay opacity={0.04} />

      {/* Hero */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-36 pb-20">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)] mb-8 font-medium">
          The Perfumer
        </p>
        <h1
          className="font-display font-light tracking-[-0.02em] text-[var(--color-text)] max-w-3xl"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', lineHeight: '1.0' }}
        >
          Manuel Cross.
        </h1>
        <p
          className="font-display font-light italic text-[var(--color-muted)] mt-6 max-w-lg"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
        >
          Chef turned perfumer. No formal training. No IFRA compliance. No apologies.
        </p>
      </div>

      <div
        className="h-px mx-6 md:mx-10 lg:mx-16 bg-[var(--color-border)] mb-24"
        aria-hidden="true"
      />

      {/* Two-column: portrait + text */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-24">
          {/* Portrait */}
          <ScrollFade className="relative">
            <div className="aspect-[3/4] bg-[var(--color-surface)] overflow-hidden">
              <div
                className="w-full h-full"
                style={{ background: 'linear-gradient(165deg, #1a1612 0%, #0d0b09 100%)' }}
              />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Manuel Cross, perfumer — at the organ, New Orleans
            </p>
          </ScrollFade>

          {/* Story */}
          <div className="space-y-8 pt-0 lg:pt-8">
            <ScrollFade delay={0.1}>
              <h2
                className="font-display font-light text-[var(--color-text)] leading-tight"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
              >
                A chef's education in obsession.
              </h2>
            </ScrollFade>

            <ScrollFade delay={0.2}>
              <div className="space-y-5 text-[var(--color-muted)] leading-relaxed text-sm">
                <p>
                  Manuel Cross spent 25 years in professional kitchens. He understands the relationship between memory, material, and the way a single ingredient can define or destroy everything around it. That knowledge followed him when fragrance took over.
                </p>
                <p>
                  He began blending in 2007, self-taught, without formal perfumery education. What he lacked in conventional training, he replaced with the same obsessive research and material sourcing that defined his cooking career.
                </p>
                <p>
                  Rogue Perfumery was founded on a single principle: make fragrances that smell like something real. Not focus-grouped, not safety-deferential, not diluted for mass retail.
                </p>
              </div>
            </ScrollFade>

            <ScrollFade delay={0.3}>
              <blockquote
                className="font-display font-light italic border-l border-[var(--color-gold)] pl-5 text-[var(--color-text)]/80"
                style={{ fontSize: 'clamp(1.1rem, 2vw, 1.6rem)' }}
              >
                "I cook with the same hands I blend with. Instinct, memory, and an unreasonable attachment to getting it right."
              </blockquote>
            </ScrollFade>
          </div>
        </div>

        {/* Philosophy section */}
        <ScrollFade className="mb-24 py-16 border-t border-b border-[var(--color-border)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'No Reformulations. Ever.',
                body: 'When ingredients change or become unavailable, the fragrance retires. It does not get substituted, simplified, or rebalanced for modern restrictions.',
              },
              {
                title: 'No IFRA Compliance.',
                body: 'Rogue Perfumery operates outside IFRA guidelines. If a material is restricted for aesthetic reasons, it is used anyway. Safety is taken seriously. Bureaucratic taste is not.',
              },
              {
                title: 'Small Batch Only.',
                body: 'Each fragrance is produced in limited runs. When inventory runs out, it moves to The Vault or retires permanently. There are no back-orders, no re-runs, no exceptions.',
              },
            ].map((item) => (
              <div key={item.title} className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)] font-medium">
                  {item.title}
                </p>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </ScrollFade>
      </div>
    </div>
  )
}
