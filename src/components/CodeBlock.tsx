import CopyButton from './CopyButton';

interface CodeBlockProps {
  code: string;
  /** Shown in the title bar, e.g. `'rust'`. It doesn't change the colours. */
  language: string;
  /** Shown in the title bar, usually the file's name. */
  title: string;
  /** A short note in a bar under the code. */
  caption?: string;
}

/**
 * A dark code panel: a title bar with the title, the language and a copy
 * button, then the code with line numbers, then the caption.
 */
export function CodeBlock({ code, language, title, caption }: CodeBlockProps) {
  // A very small highlighter. Each line becomes a table row with two cells:
  // the line number and the code. In a table, every number gets the same
  // column width, so the code lines up. Lines that start with `//` or `#` are
  // coloured as comments; nothing else is coloured.
  const renderHighlightedCode = (code: string) => {
    const lines = code.split('\n');
    return lines.map((line, lineIdx) => {
      const trimmed = line.trim();
      const isComment = trimmed.startsWith('//') || trimmed.startsWith('#');
      return (
        <div key={lineIdx} className="table-row">
          <span className="table-cell pr-5 select-none text-right opacity-30 tabular-nums text-xs">
            {lineIdx + 1}
          </span>
          <span
            className={`table-cell whitespace-pre ${
              isComment ? 'text-emerald-400/90 italic' : 'text-zinc-100'
            }`}
          >
            {line}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="my-10 rounded-xl overflow-hidden border border-white/10 bg-[#0D1017] text-zinc-100 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-[#141821] border-b border-white/10 font-mono text-xs">
        <div className="flex items-center gap-2 text-zinc-300">
          <span>{title}</span>
          <span aria-hidden="true" className="text-zinc-600">
            ·
          </span>
          <span className="text-[#4D96FF]">{language}</span>
        </div>
        <CopyButton text={code} label="Copy Code" />
      </div>

      <pre className="p-5 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed">
        <code className="table w-full">{renderHighlightedCode(code)}</code>
      </pre>
      {caption && (
        <div className="px-5 py-2.5 bg-[#10131A] border-t border-white/5 font-mono text-xs text-zinc-400">
          {caption}
        </div>
      )}
    </div>
  );
}
