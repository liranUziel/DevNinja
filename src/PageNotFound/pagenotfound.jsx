import React from 'react';
import Skatch from './skatch.jsx';
import { sketch } from './pagenotfoundSketch.js';

export function Pagenotfound({ onGoHome, isLight = false }) {
  return (
    <div className="max-w-[1180px] mx-auto px-6 py-12 md:py-16 flex flex-col items-center justify-center">
      <div className="w-full flex justify-center">
        <Skatch sketch={sketch} isLight={isLight} />
      </div>
      {onGoHome && (
        <div className="mt-8">
          <button
            type="button"
            onClick={onGoHome}
            className="font-mono text-xs underline opacity-70 hover:opacity-100 cursor-pointer"
          >
            ← Return to Dev Ninja Home
          </button>
        </div>
      )}
    </div>
  );
}

export default Pagenotfound;
