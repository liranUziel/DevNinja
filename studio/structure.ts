/**
 * @fileoverview The list on the left of the editor: your details first
 * (one document), then the projects and the posts.
 */
import { CaseIcon } from '@sanity/icons/Case';
import { CogIcon } from '@sanity/icons/Cog';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // A fixed document id makes this a single document.
      S.listItem()
        .title('Your details')
        .icon(CogIcon)
        .child(S.document().schemaType('settings').documentId('settings').title('Your details')),
      S.divider(),
      S.documentTypeListItem('project').title('Projects').icon(CaseIcon),
      S.documentTypeListItem('post').title('Blog posts').icon(DocumentTextIcon),
    ]);
