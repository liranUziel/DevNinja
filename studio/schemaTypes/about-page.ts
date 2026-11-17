/**
 * @fileoverview The About page: a grid of text boxes and photo boxes, in
 * the order you put them here.
 */
import { ImageIcon } from '@sanity/icons/Image';
import { TextIcon } from '@sanity/icons/Text';
import { UserIcon } from '@sanity/icons/User';
import { defineArrayMember, defineField, defineType } from 'sanity';

/** How much room a box takes in the grid. On a phone, every box is one column. */
const size = defineField({
  name: 'size',
  type: 'string',
  description: 'How much room it takes in the grid, on a wide screen.',
  options: {
    list: [
      { title: 'Normal (1 column)', value: 'normal' },
      { title: 'Wide (2 columns)', value: 'wide' },
      { title: 'Tall (2 rows)', value: 'tall' },
    ],
    layout: 'radio',
    direction: 'horizontal',
  },
  initialValue: 'normal',
  validation: (rule) => rule.required(),
});

/** The small line at the bottom of a box, e.g. who said a quote. */
const metaLine = defineField({ name: 'metaLine', title: 'Small line at the bottom', type: 'string' });

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'blocks',
      title: 'Boxes',
      type: 'array',
      description: 'Drag them to change the order.',
      of: [
        defineArrayMember({
          name: 'aboutText',
          title: 'Text box',
          type: 'object',
          icon: TextIcon,
          fields: [
            defineField({ name: 'kicker', type: 'string', description: 'Optional. A small label above the title.' }),
            defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'body', type: 'text', rows: 5 }),
            metaLine,
            size,
          ],
          preview: { select: { title: 'title', subtitle: 'kicker' } },
        }),
        defineArrayMember({
          name: 'aboutPhoto',
          title: 'Photo box',
          type: 'object',
          icon: ImageIcon,
          fields: [
            defineField({
              name: 'image',
              type: 'image',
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
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'caption', type: 'string' }),
            metaLine,
            size,
          ],
          preview: { select: { title: 'title', subtitle: 'caption', media: 'image' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
});
