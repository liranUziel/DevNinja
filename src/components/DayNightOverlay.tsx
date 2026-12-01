import type { CSSProperties } from 'react';
import { Sun, Moon } from 'lucide-react';

interface DayNightOverlayProps {
  to: 'light' | 'dark';
}

export const DayNightOverlay = ({ to }: DayNightOverlayProps) => {
  const isNight = to === 'dark';
  const text = isNight ? '/time set night' : '/time set day';
  return (
    <div
      className="daynight-overlay fixed inset-0 z-[100] grid place-items-center bg-page/40 backdrop-blur-md"
      data-to={to}
    >
      <div className="daynight-card w-[280px] rounded-2xl border border-line bg-surface p-4 shadow-xl">
        <div
          aria-hidden="true"
          className="relative h-[120px] overflow-hidden rounded-xl"
        >
          <div
            className={`${isNight ? 'sky-to-night' : 'sky-to-day'} absolute inset-0 text-ink`}
          >
            <span className="absolute size-1 rounded-full bg-white top-[12px] left-[28px]" />
            <span className="absolute size-1 rounded-full bg-white top-[40px] left-[64px]" />
            <span className="absolute size-1 rounded-full bg-white top-[22px] left-[180px]" />
            <span className="absolute size-1 rounded-full bg-white top-[50px] left-[214px]" />
            <span className="absolute size-1 rounded-full bg-white top-[64px] left-[36px]" />
            <span className="absolute size-1 rounded-full bg-white top-[34px] left-[150px]" />
          </div>
          <div
            className={`${isNight ? 'arm-set' : 'arm-rise'} absolute left-1/2 -bottom-8 h-[136px] w-0 origin-bottom`}
          >
            <Sun
              size={28}
              className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2  text-ink"
            />
          </div>
          <div
            className={`${isNight ? 'arm-rise' : 'arm-set'} absolute left-1/2 -bottom-8 h-[136px] w-0 origin-bottom`}
          >
            <Moon
              size={28}
              className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 text-slate-100"
            />
          </div>
        </div>
        <p role="status" className="mt-3 font-mono text-sm text-ink">
          <span
            className="type-in"
            style={{ '--chars': text.length } as CSSProperties}
          >
            {text}
          </span>
          <span
            aria-hidden="true"
            className="• cursor-blink inline-block w-[0.6ch] h-[1.1em] bg-current align-bottom"
          />
        </p>
      </div>
    </div>
  );
};
