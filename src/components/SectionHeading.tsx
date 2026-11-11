interface SectionHeadingProps {
  /** The small line above the heading, e.g. `'I. Selected Works'`. */
  kicker: string;
  title: string;
  /** Shown after `title`, in italic serif. */
  italic: string;
  /** `'h1'` for a page's main title, shown larger. Defaults to `'h2'`. */
  as?: 'h1' | 'h2';
}

/**
 * A section title: a small kicker line, then the heading, which ends in a few
 * italic serif words.
 */
export function SectionHeading({
  kicker,
  title,
  italic,
  as = 'h2',
}: SectionHeadingProps) {
  const Heading = as;
  const size = as === 'h1' ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-4xl';
  return (
    <div>
      <div className="font-mono text-xs mb-2 text-subtle">{kicker}</div>
      <Heading
        className={`font-display ${size} font-bold tracking-tight`}
        style={{ textWrap: 'balance' }}
      >
        {title} <span className="font-serif italic font-normal">{italic}</span>
      </Heading>
    </div>
  );
}
