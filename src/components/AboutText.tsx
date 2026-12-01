import { getSettings } from '../data/content';
import { TechTagRect } from './TechTagRect';

/**
 * The About paragraph and the tools you work with, from "Your details" in
 * the Studio. Line breaks you type in the paragraph are kept. Shows nothing
 * until at least one of the two is filled in.
 */
export function AboutText() {
  const { about, tools } = getSettings();
  if (!about && tools.length === 0) return null;

  return (
    <div className="space-y-8">
      {about && (
        <p className="max-w-3xl text-lg sm:text-xl leading-[1.7] text-muted whitespace-pre-line">
          {about}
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
