import { getSettings } from '../data/content';
import { TechTagRect } from './TechTagRect';

/**
 * The About paragraph and the tools you work with, from "Your details" in
 * the Studio. Line breaks you type in the paragraph are kept. Shows nothing
 * until at least one of the two is filled in.
 */


/**
 * The About text with a hidden word. Letters inside {braces} in the Studio
 * show a highlight when selected. Every other letter shows none, so
 * dragging across the paragraph lights up only the hidden word.
 */
function EasterEggText({ text }: { text: string }) {
  const parts = text.split(/(\{[^{}]*\})/);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('{') && part.endsWith('}') ? (
          <span key={i} className="selection:bg-accent selection:text-on-accent">
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={i} className="selection:bg-transparent selection:text-muted">
            {part}
          </span>
        ),
      )}
    </>
  );
}

export function AboutText() {
  const { about, tools } = getSettings();
  if (!about && tools.length === 0) return null;

  return (
    <div className="space-y-8">
      {about && (
        <p className="max-w-3xl text-lg sm:text-xl leading-[1.7] text-muted whitespace-pre-line">
          <EasterEggText text={about} />
        </p>
      )}

      {tools.length > 0 && (
        <div>
          <p className="font-mono text-xs mb-3 text-subtle">
            Tools I work with
          </p>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <TechTagRect key={tool} tag={tool} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
