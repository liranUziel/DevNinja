/**
 * @fileoverview The site's router: a small one, built on the browser's History
 * API instead of a library. Pages change without a reload, and the Back and
 * Forward buttons still work. `App.tsx` picks the page from `usePath`.
 */

import { useState, useEffect } from 'react';
import type { ReactNode, MouseEvent } from 'react';

/**
 * Returns the current path, such as `/blog`, and re-renders the component
 * whenever it changes: after {@link navigate}, and when the user presses Back
 * or Forward.
 */
export function usePath(): string {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onLocationChange = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onLocationChange);
    return () => window.removeEventListener('popstate', onLocationChange);
  }, []);
  return path;
}
/**
 * Goes to the path `to` without reloading the page, then scrolls to the top.
 *
 * `pushState` changes the address but fires no event, so this sends
 * `popstate` itself. That is the event {@link usePath} listens for.
 */
export function navigate(to: string) {
  window.history.pushState(null, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

interface LinkProps {
  /** The path to go to, such as `/projects`. */
  to: string;
  className?: string;
  children: ReactNode;
  /** Runs on every click, e.g. to close the phone menu. */
  onClick?: () => void;
}

/**
 * A link that changes the page without reloading it.
 *
 * It renders a real `<a href>`. A plain left click is handled here, with
 * {@link navigate}. Any other click, such as Ctrl-click or middle-click, is
 * left to the browser, so opening the link in a new tab still works.
 */
export function Link({ to, className, children, onClick }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
