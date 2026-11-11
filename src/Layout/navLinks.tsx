/**
 * @fileoverview The site's menu: its links, and how to tell which one is the
 * current page. The header and the phone menu both use it.
 */

/** The pages in the menu, in order. */
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
];

/**
 * Whether the menu link `to` is the current page. A link also counts on the
 * pages under it: `/projects` is current on `/projects/<id>` too. Home counts
 * only on `/` itself.
 */
export function isCurrent(to: string, path: string): boolean {
  if (to === '/') return path === '/';
  return path === to || path.startsWith(`${to}/`);
}
