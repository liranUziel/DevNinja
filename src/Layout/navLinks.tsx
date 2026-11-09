// The pages in the menu. The header and the phone menu both use this list.
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
];

// Is this menu link the page we're on? "/projects" also counts on "/projects/some-id".
export function isCurrent(to: string, path: string): boolean {
  if (to === '/') return path === '/';
  return path === to || path.startsWith(`${to}/`);
}
