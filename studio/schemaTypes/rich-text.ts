/**
 * @fileoverview Rich text, for the body of posts and projects: paragraphs,
 * headings, lists, quotes, links, pictures and code blocks.
 */
import { ImageIcon } from '@sanity/icons/Image';
import { defineArrayMember, defineField, defineType } from 'sanity';

/** The code box's language list. Its value is what the site shows in blue. */
const LANGUAGES = [
  { title: 'TypeScript', value: 'typescript' },
  { title: 'TSX', value: 'tsx' },
  { title: 'JavaScript', value: 'javascript' },
  { title: 'JSON', value: 'json' },
  { title: 'CSS', value: 'css' },
  { title: 'HTML', value: 'html' },
  { title: 'Shell', value: 'sh' },
  { title: 'Python', value: 'python' },
  { title: 'Rust', value: 'rust' },
  { title: 'Go', value: 'golang' },
  { title: 'Plain text', value: 'text' },
];

export const richText = defineType({
  name: 'richText',
  title: 'Rich text',
  type: 'array',
  of: [
    // Text: a paragraph, a heading, a quote or a list item.
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Heading', value: 'h2' },
        { title: 'Small heading', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullets', value: 'bullet' },
        { title: 'Numbers', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
          { title: 'Code', value: 'code' },
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              defineField({
                name: 'href',
                type: 'url',
                title: 'URL',
                description: 'A full address (https://…), or one of the site\'s own, like /projects.',
                validation: (rule) =>
                  rule.required().uri({ scheme: ['http', 'https', 'mailto'], allowRelative: true }),
              }),
            ],
          }),
        ],
      },
    }),

    // A picture between paragraphs.
    defineArrayMember({
      type: 'image',
      icon: ImageIcon,
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'What the picture shows, for people who can\'t see it.',
          validation: (rule) => rule.required(),
        }),
        defineField({ name: 'caption', type: 'string', description: 'A short line under the picture.' }),
      ],
    }),

    // A code block, with a language and a file name.
    defineArrayMember({
      type: 'code',
      options: { withFilename: true, languageAlternatives: LANGUAGES },
    }),
  ],
});
