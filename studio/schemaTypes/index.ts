/**
 * @fileoverview Every content type the editor knows.
 */
import { post } from './post';
import { project } from './project';
import { richText } from './rich-text';
import { settings } from './settings';

export const schemaTypes = [settings, project, post, richText];

/** Types with only one document. It has a fixed id: its own name. */
export const SINGLETONS = ['settings'];
