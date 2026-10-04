import React from 'react';

interface TechTagRectProps {
  tag: string;
  isLight: boolean;
  onClick?: (e: React.MouseEvent) => void;
  active?: boolean;
}

interface TagPalette {
  light: string;
  dark: string;
}

const TAG_COLOR_MAP: Record<string, TagPalette> = {
  Rust: {
    light: 'bg-amber-50 text-amber-900 border-amber-300/90',
    dark: 'bg-amber-950/55 text-amber-300 border-amber-700/50',
  },
  TypeScript: {
    light: 'bg-blue-50 text-blue-800 border-blue-200',
    dark: 'bg-blue-950/55 text-blue-300 border-blue-700/50',
  },
  WebGPU: {
    light: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    dark: 'bg-indigo-950/55 text-indigo-300 border-indigo-700/50',
  },
  gRPC: {
    light: 'bg-teal-50 text-teal-800 border-teal-200',
    dark: 'bg-teal-950/55 text-teal-300 border-teal-700/50',
  },
  GLSL: {
    light: 'bg-purple-50 text-purple-800 border-purple-200',
    dark: 'bg-purple-950/55 text-purple-300 border-purple-700/50',
  },
  'React 19': {
    light: 'bg-sky-50 text-sky-800 border-sky-200',
    dark: 'bg-sky-950/55 text-sky-300 border-sky-700/50',
  },
  React: {
    light: 'bg-sky-50 text-sky-800 border-sky-200',
    dark: 'bg-sky-950/55 text-sky-300 border-sky-700/50',
  },
  WebAudio: {
    light: 'bg-rose-50 text-rose-800 border-rose-200',
    dark: 'bg-rose-950/55 text-rose-300 border-rose-700/50',
  },
  WebAssembly: {
    light: 'bg-violet-50 text-violet-800 border-violet-200',
    dark: 'bg-violet-950/55 text-violet-300 border-violet-700/50',
  },
  Wasm: {
    light: 'bg-violet-50 text-violet-800 border-violet-200',
    dark: 'bg-violet-950/55 text-violet-300 border-violet-700/50',
  },
  Go: {
    light: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    dark: 'bg-cyan-950/55 text-cyan-300 border-cyan-700/50',
  },
  Zig: {
    light: 'bg-orange-50 text-orange-800 border-orange-200',
    dark: 'bg-orange-950/55 text-orange-300 border-orange-700/50',
  },
  'C++20': {
    light: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dark: 'bg-emerald-950/55 text-emerald-300 border-emerald-700/50',
  },
  SIMD: {
    light: 'bg-lime-50 text-lime-800 border-lime-300/80',
    dark: 'bg-lime-950/50 text-lime-300 border-lime-700/50',
  },
  Arrow: {
    light: 'bg-slate-100 text-slate-800 border-slate-300',
    dark: 'bg-zinc-800/80 text-zinc-200 border-zinc-600/60',
  },
  'Three.js': {
    light: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    dark: 'bg-fuchsia-950/55 text-fuchsia-300 border-fuchsia-700/50',
  },
  CRDT: {
    light: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dark: 'bg-emerald-950/55 text-emerald-300 border-emerald-700/50',
  },
  Cryptography: {
    light: 'bg-rose-50 text-rose-800 border-rose-200',
    dark: 'bg-rose-950/55 text-rose-300 border-rose-700/50',
  },
};

const DEFAULT_PALETTE: TagPalette = {
  light: 'bg-slate-100 text-slate-700 border-slate-300',
  dark: 'bg-zinc-800 text-zinc-300 border-zinc-700',
};

export const TechTagRect: React.FC<TechTagRectProps> = ({
  tag,
  isLight,
  onClick,
  active = false,
}) => {
  const palette = TAG_COLOR_MAP[tag] || DEFAULT_PALETTE;
  const colorClasses = isLight ? palette.light : palette.dark;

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
