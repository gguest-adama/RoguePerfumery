import { defineField, defineType } from 'sanity'

export const brandStatement = defineType({
  name: 'brandStatement',
  title: 'Brand Statement',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote / Manifesto',
      type: 'text',
      rows: 4,
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'attribution',
      title: 'Attribution',
      type: 'string',
      initialValue: '— Manuel Cross',
    }),
  ],
  preview: {
    select: { title: 'quote' },
  },
})
