import { createClient } from '@sanity/client';

export const sanity = createClient({
  // Which project and dataset to read. A public dataset can be read by
  // anyone, so these aren't secrets.
  projectId: 'tcyjw8jj',
  dataset: 'production',
  // The API version this code was written for. Keep it fixed: an old
  // version never changes behaviour.
  apiVersion: '2025-02-19',
  // Read from Sanity's fast cache.
  useCdn: true,
  // Only published documents. Drafts stay in the Studio.
  perspective: 'published',
});
