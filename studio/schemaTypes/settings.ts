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
