/**
 * @fileoverview A project: its card in the project lists, and its own page
 * at /projects/<slug>.
 */
import { CaseIcon } from '@sanity/icons/Case';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const project = defineType({
  name: 'project',
  type: 'document',
  icon: CaseIcon,
  fields: [
    // ---- the card
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'The end of the page\'s address: /projects/<slug>. Press Generate to make it from the title.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      description: 'The Projects page has a filter button for each category. Spell it the same way each time, e.g. "Web App".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      type: 'array',
      description: 'The technologies, e.g. React, TypeScript. Each one is a coloured tag and a filter.',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'shortDescription',
      type: 'text',
      rows: 3,
      description: 'For the card: two or three sentences.',
      validation: (rule) => [rule.required(), rule.max(220).warning('The card shows about 220 characters.')],
    }),
    defineField({
      name: 'thumbnail',
      type: 'image',
      description: 'The card\'s picture. Any size: the site asks Sanity for a small copy.',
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
    defineField({
      name: 'client',
      type: 'string',
      description: 'Who it was for. Leave it empty for your own project.',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated',
      type: 'date',
      description: 'The lists show the newest first.',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),

    // ---- links
    defineField({ name: 'repoUrl', title: 'Code (repository) URL', type: 'url' }),
    defineField({ name: 'liveUrl', title: 'Live site URL', type: 'url' }),

    // ---- the page
    defineField({
      name: 'impactMetric',
      title: 'Headline result',
      type: 'string',
      description: 'Optional. The main result in one line, e.g. "Pages load in 1 s instead of 4 s".',
    }),
    defineField({
      name: 'benchmarks',
      title: 'Numbers',
      type: 'array',
      description: 'Optional. Measured results, shown as a table.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'benchmark',
          fields: [
            defineField({ name: 'label', title: 'What you measured', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'value', title: 'The number', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'delta', title: 'The change', type: 'string', description: 'e.g. "-68% vs before"' }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        }),
      ],
    }),
    defineField({
      name: 'architectureSummary',
      title: 'Overview',
      type: 'text',
      rows: 4,
      description: 'A short paragraph on what it is and how it\'s built. Shown above the body.',
    }),
    defineField({
      name: 'body',
      type: 'richText',
      description: 'The rest of the page: headings, paragraphs, pictures and code.',
    }),
  ],

  orderings: [{ title: 'Newest first', name: 'updatedDesc', by: [{ field: 'updatedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'thumbnail' } },
});
