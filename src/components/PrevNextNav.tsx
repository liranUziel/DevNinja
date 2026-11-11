import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '../router';

interface PrevNextNavProps {
  /** All the items, in order, such as every blog post. */
  items: { id: string; title: string }[];
  currentId: string;
  /** The start of each link: `'/blog'` gives `/blog/<id>`. */
  basePath: string;
  /** Used in the labels: `'Article'` gives "Next Article". */
  noun: string;
}

/**
 * Links to the previous and the next item, such as the next blog post. It
 * wraps around: after the last item comes the first one.
 */
export function PrevNextNav({
  items,
  currentId,
  basePath,
  noun,
}: PrevNextNavProps) {
  const index = items.findIndex((item) => item.id === currentId);
  // `%` wraps the position around the ends of the list. Adding items.length
  // before it keeps the number positive when index is 0.
  const prev = items[(index - 1 + items.length) % items.length];
  const next = items[(index + 1) % items.length];

  return (
    <div className="mt-14 py-6 border-y flex items-center justify-between gap-4 border-line">
      <Link
        to={`${basePath}/${prev.id}`}
        className="text-left group max-w-[45%]"
      >
        <div className="font-mono text-[11px] opacity-55 flex items-center gap-1 mb-1">
          <ArrowLeft className="w-3 h-3" />
          <span>Previous {noun}</span>
        </div>
        <div className="font-display text-sm font-semibold truncate transition-colors group-hover:text-accent">
          {prev.title}
        </div>
      </Link>

      <Link
        to={`${basePath}/${next.id}`}
        className="text-right group max-w-[45%]"
      >
        <div className="font-mono text-[11px] opacity-55 flex items-center justify-end gap-1 mb-1">
          <span>Next {noun}</span>
          <ArrowRight className="w-3 h-3" />
        </div>
        <div className="font-display text-sm font-semibold truncate transition-colors group-hover:text-accent">
          {next.title}
        </div>
      </Link>
    </div>
  );
}
