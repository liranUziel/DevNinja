/**
 * @fileoverview Settings for the `sanity` command (`npm run dev`,
 * `npm run deploy`): which project and dataset it works on.
 */
import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'tcyjw8jj',
    dataset: 'production',
  },
  deployment: {
    // The online editor updates itself to new Sanity versions.
    autoUpdates: true,
  },
});
