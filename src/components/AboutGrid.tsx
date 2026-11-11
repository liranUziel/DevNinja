import { getAboutBlocks } from '../data/content';
import type { MasonryBlock } from '../data/content';
import { ResilientImage } from './ResilientImage';

/**
 * The About grid: text boxes and photo boxes, from `getAboutBlocks`. Each
 * block's `spanClass` sets how wide and tall it is.
 */
export function AboutGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
      {getAboutBlocks().map((block) =>
        block.type === 'image' ? (
          <ImageBlock key={block.id} block={block} />
        ) : (
          <TextBlock key={block.id} block={block} />
        ),
      )}
    </div>
  );
}

interface BlockProps {
  block: MasonryBlock;
}

/**
 * A photo box: the picture on top, then a title, a caption and an optional
 * small line.
 */
function ImageBlock({ block }: BlockProps) {
  return (
    <div
      className={`${block.spanClass} rounded-xl overflow-hidden flex flex-col justify-between border bg-surface border-line shadow-xs`}
    >
      <div className="relative flex-1 min-h-[240px] bg-slate-900">
        <ResilientImage
          src={block.imageUrl || ''}
          alt={block.imageAlt || block.title}
          fallbackTitle={block.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="font-display font-semibold text-base mb-1">
          {block.title}
        </div>
        <p className="text-xs leading-relaxed mb-2.5 text-muted">
          {block.imageCaption}
        </p>
        {block.metaLine && (
          <div className="font-mono text-[11px] opacity-55 tabular-nums">
            {block.metaLine}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * A text box: an optional small label, a title, the text, and an optional
 * line at the bottom.
 */
function TextBlock({ block }: BlockProps) {
  return (
    <div
      className={`${block.spanClass} rounded-xl p-7 sm:p-8 flex flex-col justify-between border bg-surface border-line shadow-xs`}
    >
      <div>
        {block.kicker && (
          <div className="font-mono text-xs mb-2.5 text-accent">
            {block.kicker}
          </div>
        )}
        <h3
          className="font-display text-xl font-semibold tracking-tight mb-3"
          style={{ textWrap: 'balance' }}
        >
          {block.title}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-muted">
          {block.body}
        </p>
      </div>

      {block.metaLine && (
        <div className="mt-6 pt-4 border-t font-mono text-xs border-line text-subtle">
          {block.metaLine}
        </div>
      )}
    </div>
  );
}
