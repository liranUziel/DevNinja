import React from 'react';

interface TechTagRectProps {
  tag: string;
  /** Makes the tag a button. Without it, the tag is plain text. */
  onClick?: (e: React.MouseEvent) => void;
  /** Adds a ring around the tag, e.g. when it's the selected filter. */
  active?: boolean;
}

/**
 * Each colour's Light Mode and Dark Mode classes. They're written out in full
 * because Tailwind only creates the classes it finds spelled out in the code.
 */
const COLORS = {
  amber:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/55 dark:text-amber-300 dark:border-amber-700/50',
  blue: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/55 dark:text-blue-300 dark:border-blue-700/50',
  indigo:
    'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/55 dark:text-indigo-300 dark:border-indigo-700/50',
  teal: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/55 dark:text-teal-300 dark:border-teal-700/50',
  purple:
    'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/55 dark:text-purple-300 dark:border-purple-700/50',
  sky: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/55 dark:text-sky-300 dark:border-sky-700/50',
  rose: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/55 dark:text-rose-300 dark:border-rose-700/50',
  violet:
    'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/55 dark:text-violet-300 dark:border-violet-700/50',
  cyan: 'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-950/55 dark:text-cyan-300 dark:border-cyan-700/50',
  orange:
    'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/55 dark:text-orange-300 dark:border-orange-700/50',
  emerald:
    'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/55 dark:text-emerald-300 dark:border-emerald-700/50',
  lime: 'bg-lime-50 text-lime-800 border-lime-200 dark:bg-lime-950/55 dark:text-lime-300 dark:border-lime-700/50',
  fuchsia:
    'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200 dark:bg-fuchsia-950/55 dark:text-fuchsia-300 dark:border-fuchsia-700/50',
  gray: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
};

/** The colour of each tag. A tag that isn't listed here is gray. */
const TAG_COLORS: Record<string, keyof typeof COLORS> = {
  Rust: 'amber',
  TypeScript: 'blue',
  WebGPU: 'indigo',
  gRPC: 'teal',
  GLSL: 'purple',
  React: 'sky',
  'React 19': 'sky',
  WebAudio: 'rose',
  Cryptography: 'rose',
  WebAssembly: 'violet',
  Wasm: 'violet',
  Go: 'cyan',
  Zig: 'orange',
  'C++20': 'emerald',
  CRDT: 'emerald',
  SIMD: 'lime',
  'Three.js': 'fuchsia',
};

/**
 * A small coloured label for a technology, such as `Rust`. With `onClick` it's
 * a button: the Projects page uses that for its stack filter.
 */
export const TechTagRect: React.FC<TechTagRectProps> = ({
  tag,
  onClick,
  active = false,
}) => {
  const colorClasses = COLORS[TAG_COLORS[tag] ?? 'gray'];

  const baseClasses = `inline-flex items-center px-2 py-0.5 rounded-[3px] border font-mono text-[11px] font-medium leading-tight tracking-tight whitespace-nowrap transition-transform duration-150 ${colorClasses} ${
    active ? 'ring-1 ring-current font-semibold' : ''
  }`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${baseClasses} cursor-pointer hover:-translate-y-0.5`}
      >
        {tag}
      </button>
    );
  }

  return <span className={baseClasses}>{tag}</span>;
};
