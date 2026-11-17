/**
 * @fileoverview Every content type the editor knows.
 */
import { aboutPage } from './about-page';
import { post } from './post';
import { project } from './project';
import { richText } from './rich-text';
import { settings } from './settings';

export const schemaTypes = [settings, aboutPage, project, post, richText];

/** Types with only one document each. They have a fixed id: their own name. */
export const SINGLETONS = ['settings', 'aboutPage'];
