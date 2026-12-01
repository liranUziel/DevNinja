/**
 * @fileoverview Your details: the things the whole site needs once, like
 * your name, your email and your resume.
 */
import { CogIcon } from '@sanity/icons/Cog';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const settings = defineType({
  name: 'settings',
  title: 'Your details',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'role', type: 'string', description: 'e.g. "Full-Stack Developer".' }),
    defineField({ name: 'location', type: 'string', description: 'e.g. "Israel".' }),
    defineField({
      name: 'email',
      type: 'string',
      description: 'Shown in the contact section.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'headline',
      type: 'string',
      description: 'The big sentence at the top of the home page.',
    }),
    defineField({
      name: 'intro',
      type: 'text',
      rows: 3,
      description: 'The smaller text under the headline: what the site is, and why someone should get in touch.',
    }),
    defineField({
      name: 'about',
      type: 'text',
      rows: 4,
      description: 'The About section: one short paragraph about you.',
    }),
defineField({
      name: 'tools',
      type: 'array',
      description: 'The tools you work with, e.g. React, TypeScript. Shown as tags under your About.',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'resume',
      type: 'file',
      description: 'A PDF. The "Resume" buttons download it.',
      options: { accept: 'application/pdf' },
    }),
    defineField({
      name: 'socialLinks',
      title: 'Links',
      type: 'array',
      description: 'e.g. GitHub, LinkedIn.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'url', title: 'URL', type: 'url', validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Your details' }) },
});
