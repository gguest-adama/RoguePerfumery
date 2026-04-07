import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'rogue-perfumery',
  title: 'Rogue Perfumery',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Homepage Hero')
              .child(S.document().schemaType('homepageHero').documentId('homepageHero')),
            S.listItem()
              .title('Brand Statement')
              .child(S.document().schemaType('brandStatement').documentId('brandStatement')),
            S.listItem()
              .title('About Page')
              .child(S.document().schemaType('about').documentId('about')),
            S.divider(),
            S.documentTypeListItem('journalPost').title('Journal Posts'),
            S.documentTypeListItem('retailer').title('Retailers'),
            S.documentTypeListItem('banner').title('Banners'),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
