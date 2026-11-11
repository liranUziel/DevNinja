import { useRef } from 'react';
import type { ThemeMode } from '../data/portfolioData';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: ThemeMode;
  /** Called with the new theme, also `'terminal'` after the three clicks. */
  onChange: (theme: ThemeMode) => void;
}

/**
 * The theme switch in the header, drawn as `( O)`, with a knob that slides to
 * the current side. The left half picks Light Mode, and the right half Dark
 * Mode. Clicking the right half three times in a row while already in Dark
 * Mode opens Terminal Mode.
 */
export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  const darkClicks = useRef(0);
  const isLight = theme === 'light';

  const clickLeft = () => {
    darkClicks.current = 0;
    onChange('light');
  };

  const clickRight = () => {
    if (isLight) {
      darkClicks.current = 0;
      onChange('dark');
      return;
    }
    darkClicks.current += 1;
    if (darkClicks.current >= 3) {
      darkClicks.current = 0;
      onChange('terminal');
    }
  };

  return (
    <div
      role="group"
      aria-label="Theme Toggle Switch: Left side for Light Mode (O    ), Right side for Dark Mode (    O)"
      className="relative inline-flex items-center w-[76px] h-8 rounded-full border font-mono text-[11px] select-none overflow-hidden transition-colors bg-raised border-line-strong text-ink"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1 bottom-1 w-6 rounded-full flex items-center justify-center font-semibold transition-transform duration-200 bg-accent text-on-accent ${
          isLight ? 'translate-x-1' : 'translate-x-11.5'
        }`}
      >
        {isLight ? (
          <Sun color="currentColor" size={16} />
        ) : (
          <Moon color="currentColor" size={16} />
        )}
      </div>

      <button
        type="button"
        onClick={clickLeft}
        title={
          isLight
            ? 'Light Mode active (O    )'
            : 'Click left side to switch to Light Mode (O    )'
        }
        aria-label="Light mode left toggle side"
        className="relative z-10 w-1/2 h-full flex items-center justify-start pl-2 cursor-pointer focus:outline-none"
      >
        <span className="opacity-35">(</span>
      </button>

      <button
        type="button"
        onClick={clickRight}
        title="Dark Mode"
        aria-label="Dark mode right toggle side"
        className="relative z-10 w-1/2 h-full flex items-center justify-end pr-2 cursor-pointer focus:outline-none"
      >
        <span className="opacity-35">)</span>
      </button>
    </div>
  );
}
