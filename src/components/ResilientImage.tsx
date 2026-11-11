import React, { useState } from 'react';
import { Terminal } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  /** Shown in the placeholder box, under a terminal icon. */
  fallbackTitle: string;
  /** Styles the image, or the placeholder box in its place. */
  className?: string;
}

/**
 * An image that never shows as broken. If `src` is empty or the image fails
 * to load, a placeholder box with `fallbackTitle` takes its place.
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center select-none bg-raised text-muted ${className}`}
      >
        <Terminal className="w-7 h-7 mb-2 opacity-60" />
        <span className="font-mono text-xs tracking-tight opacity-80">
          {fallbackTitle}
        </span>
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
