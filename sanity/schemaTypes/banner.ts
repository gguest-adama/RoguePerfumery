import { defineField, defineType } from 'sanity'

export const banner = defineType({
  name: 'banner',
  title: 'Announcement Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'message',
      title: 'Message',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'link',
      title: 'Link (optional)',
      type: 'string',
    }),
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'message',
      subtitle: 'active',
    },
  },
})
