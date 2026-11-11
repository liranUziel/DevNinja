import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from '../router';

interface BackBarProps {
  backTo: string;
  backLabel: string;
  /** Where you are, shown after the `/`, such as the post's address. */
  crumb: string;
  /** Shown on the right of the bar, such as a copy-link button. */
  children?: ReactNode;
}

/**
 * The bar at the top of a detail page: a back link, then where you are, and
 * on the right, anything passed in as `children`.
 */
export function BackBar({ backTo, backLabel, crumb, children }: BackBarProps) {
  return (
    <div className="mb-10 pb-6 border-b border-current/10 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-xs sm:text-sm">
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 font-medium transition-colors whitespace-nowrap text-muted hover:text-accent"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </Link>
        <span aria-hidden="true" className="opacity-35">
          /
        </span>
        <span className="font-mono text-xs opacity-75 truncate max-w-[260px]">
          {crumb}
        </span>
      </div>

      {children}
    </div>
  );
}
