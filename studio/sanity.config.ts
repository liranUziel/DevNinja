/**
 * @fileoverview The editor (Sanity Studio) for the Dev Ninja site: which
 * project it edits, its content types, its tools, and the list on the left.
 */
import { codeInput } from '@sanity/code-input';
import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { SINGLETONS, schemaTypes } from './schemaTypes';
import { structure } from './structure';

export default defineConfig({
  name: 'default',
  title: 'Dev Ninja',

  projectId: 'tcyjw8jj',
  dataset: 'production',

  plugins: [
    structureTool({ structure }),
    // Code blocks in posts and projects: a code box with a language and a file name.
    codeInput(),
    // "Vision": a page to try GROQ queries, the language the site uses to ask for content.
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Your details and the About page exist once each, so they can't be created from the "+" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },

  document: {
    // ...and they can't be duplicated or deleted, only edited and published.
    actions: (actions, { schemaType }) =>
      SINGLETONS.includes(schemaType)
        ? actions.filter(({ action }) => action === 'publish' || action === 'discardChanges' || action === 'restore')
        : actions,
  },
});
