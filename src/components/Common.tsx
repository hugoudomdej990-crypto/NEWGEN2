import { useState } from 'react';

interface MaterialIconProps {
  name: string;
  className?: string;
}

export function MaterialIcon({ name, className = '' }: MaterialIconProps) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'NEW GEN TNW',
  fallbackIcon = 'image',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setHasError(false);
  }

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-primary-container/40 via-light-surface-container-low to-light-secondary-container text-light-on-surface p-gutter-md text-center ${className}`}
      >
        <MaterialIcon name={fallbackIcon} className="text-headline-lg text-light-secondary mb-gutter-xs" />
        <span className="font-title text-label-sm text-light-on-surface-variant">{fallbackLabel}</span>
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
    />
  );
}
