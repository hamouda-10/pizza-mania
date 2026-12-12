import React, { useEffect, useState } from 'react';
import { getCachedNormalizedUrl, getNormalizedPizzaUrl } from '../lib/pizzaNormalizer';

interface NormalizedPizzaImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  draggable?: boolean;
  priority?: boolean;
  onNormalizedReady?: () => void;
}

/**
 * Displays a circular overhead pizza with normalized center, identical radius,
 * and clean alpha transparency around the organic blistered crust.
 * Never exposes a broken frame or square black border while processing.
 */
export const NormalizedPizzaImage: React.FC<NormalizedPizzaImageProps> = ({
  src,
  alt,
  className = '',
  style,
  draggable = false,
  priority = false,
  onNormalizedReady,
}) => {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => getCachedNormalizedUrl(src) ?? src);
  const [isNormalized, setIsNormalized] = useState<boolean>(() => Boolean(getCachedNormalizedUrl(src)));
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    const cached = getCachedNormalizedUrl(src);
    if (cached) {
      setResolvedSrc(cached);
      setIsNormalized(true);
      onNormalizedReady?.();
      return;
    }

    let cancelled = false;
    setResolvedSrc(src);
    setIsNormalized(false);

    getNormalizedPizzaUrl(src).then((url) => {
      if (cancelled) return;
      setResolvedSrc(url);
      setIsNormalized(url !== src);
      onNormalizedReady?.();
    });

    return () => {
      cancelled = true;
    };
  }, [src, onNormalizedReady]);

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-gradient-to-br from-[#3a1f14] to-[#1a0d08] border border-white/10 text-center p-6 ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-lg tracking-wide text-[#f6e8d4] uppercase">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      draggable={draggable}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={`select-none object-contain ${isNormalized ? '' : 'rounded-full'} ${className}`}
      style={{
        // Gentle circular clip fallback during the ~20ms before canvas alpha completes
        clipPath: isNormalized ? undefined : 'circle(44% at 50% 50%)',
        ...style,
      }}
    />
  );
};
