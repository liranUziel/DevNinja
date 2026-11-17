/**
 * @fileoverview A blog post: its row in the blog list, and its own page at
 * /blog/<slug>.
 */
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const post = defineType({
  name: 'post',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'The end of the post\'s address: /blog/<slug>. Press Generate to make it from the title.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'topic',
      type: 'string',
      description: 'The Blog page has a filter button for each topic. Spell it the same way each time.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated',
      type: 'date',
      description: 'Optional: only when you change the post later. The lists use the newer date.',
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 3,
      description: 'For the blog list: what the post is about, in two or three sentences.',
      validation: (rule) => [rule.required(), rule.max(260).warning('Keep it short: it\'s a preview.')],
    }),
    defineField({
      name: 'thumbnail',
      type: 'image',
      description: 'Optional. Without one, the list shows the topic in its place.',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'What the picture shows, for people who can\'t see it.',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({ name: 'body', type: 'richText', validation: (rule) => rule.required() }),
    defineField({
      name: 'keyTakeaways',
      type: 'array',
      description: 'Optional. The points for the Key Takeaways box at the end. No points: no box.',
      of: [defineArrayMember({ type: 'string' })],
    }),
  ],

  orderings: [{ title: 'Newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'topic', media: 'thumbnail' } },
});
