import { PortableText } from '@portabletext/react';
import type { PortableTextComponents } from '@portabletext/react';
import type { RichTextBlock } from '../data/content';
import { Link } from '../router';
import { CodeBlock } from './CodeBlock';

const components: PortableTextComponents = {
  // Text blocks, by their style in the Studio.
  block: {
    normal: ({ children }) => (
      <p className="text-base leading-[1.8] text-muted">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="font-display text-2xl font-semibold tracking-tight pt-6">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-xl font-semibold tracking-tight pt-4">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-accent pl-5 italic text-muted">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 space-y-2 text-muted">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 space-y-2 text-muted">{children}</ol>
    ),
  },
  // Styles inside a line of text.
  marks: {
    code: ({ children }) => (
      <code className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-raised">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const href: string = value?.href ?? '';
      // A link to one of the site's own pages opens without a reload.
      if (href.startsWith('/')) {
        return (
          <Link to={href} className="text-accent underline underline-offset-2">
            {children}
          </Link>
        );
      }
      const external = href.startsWith('http');
      return (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          className="text-accent underline underline-offset-2"
        >
          {children}
        </a>
      );
    },
  },
  // Blocks that aren't text.
  types: {
    image: ({ value }) => (
      <figure>
        <img
          src={value.url}
          alt={value.alt ?? ''}
          loading="lazy"
          className="w-full rounded-xl border border-line"
        />
        {value.caption && (
          <figcaption className="mt-2 text-sm text-subtle">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
    code: ({ value }) => (
      <CodeBlock
        code={value.code ?? ''}
        language={value.language ?? 'text'}
        title={value.filename ?? 'Code'}
      />
    ),
  },
};

export function RichText({ value }: { value: RichTextBlock[] }) {
  return (
    <div className="space-y-6">
      <PortableText value={value} components={components} />
    </div>
  );
}
