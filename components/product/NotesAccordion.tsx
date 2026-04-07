import React from 'react'
import type { RogueMetafields } from '@/lib/shopify/types'
import { Accordion } from '@/components/ui/Accordion'

interface NotesAccordionProps {
  metafields: RogueMetafields
  descriptionHtml: string
}

function NotesPyramid({ mf }: { mf: RogueMetafields }) {
  const tiers = [
    { label: 'Top Notes', value: mf.notes_top },
    { label: 'Heart Notes', value: mf.notes_heart },
    { label: 'Base Notes', value: mf.notes_base },
  ].filter(t => t.value)

  if (tiers.length === 0) return <p className="text-[var(--color-muted)] text-sm">Notes not specified.</p>

  return (
    <div className="space-y-4">
      {tiers.map(({ label, value }) => (
        <div key={label}>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-gold)] mb-2">
            {label}
          </p>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">{value}</p>
        </div>
      ))}
    </div>
  )
}

export function NotesAccordion({ metafields, descriptionHtml }: NotesAccordionProps) {
  const mf = metafields

  const items = [
    {
      id: 'notes',
      title: 'Fragrance Notes',
      content: <NotesPyramid mf={mf} />,
    },
    {
      id: 'story',
      title: 'The Story',
      content: (
        <div
          className="prose prose-sm prose-invert max-w-none text-[var(--color-muted)] leading-relaxed
            [&_p]:mb-4 [&_strong]:text-[var(--color-text)]"
          dangerouslySetInnerHTML={{ __html: descriptionHtml }}
        />
      ),
    },
    {
      id: 'details',
      title: 'Details & Batch Info',
      content: (
        <div className="space-y-3 text-sm text-[var(--color-muted)]">
          {mf.batch_info && (
            <p>
              <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-gold)] mr-2">Batch:</span>
              {mf.batch_info}
            </p>
          )}
          <p>
            <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-gold)] mr-2">Concentration:</span>
            Extrait de Parfum
          </p>
          <p className="leading-relaxed">
            All Rogue Perfumery fragrances are made in small batches with no reformulations. Each batch may present subtle variations — this is intentional and part of the character.
          </p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      content: (
        <div className="space-y-3 text-sm text-[var(--color-muted)] leading-relaxed">
          <p>Orders ship within 3–5 business days. Domestic shipping via USPS Priority Mail.</p>
          <p>Due to the nature of artisan perfumery, we do not accept returns on fragrance. If your order arrives damaged, contact us within 7 days with photos.</p>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-muted)]/60">
            All sales are final on Vault items.
          </p>
        </div>
      ),
    },
  ]

  return <Accordion items={items} defaultOpen="notes" />
}
