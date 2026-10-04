import React, { useState } from 'react';
import { Terminal } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  isLight: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  isLight,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${
          isLight
            ? 'bg-gradient-to-br from-slate-100 via-slate-200/70 to-blue-50 text-slate-700'
            : 'bg-gradient-to-br from-[#1A1D24] via-[#121418] to-[#0D1B2A] text-zinc-300'
        } ${className}`}
      >
        <Terminal className="w-7 h-7 mb-2 opacity-60" />
        <span className="font-mono text-xs tracking-tight opacity-80">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
