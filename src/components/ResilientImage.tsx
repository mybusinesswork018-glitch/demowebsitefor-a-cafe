import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
}

function getOptimizedWebpBase(src: string): string | null {
  if (
    !src.startsWith('/assets/aistudio/') &&
    !src.startsWith('/src/assets/images/')
  ) {
    return null;
  }
  const fileName = src.split('/').pop();
  if (!fileName) return null;
  return fileName.replace(/\.[^.]+$/, '');
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
  sizes = '(max-width: 768px) 92vw, (max-width: 1200px) 50vw, 640px',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const webpBase = getOptimizedWebpBase(src);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1C1511] text-[#C7B8A5] p-6 text-center ${className}`}
      >
        <Coffee className="w-7 h-7 text-[#D4A359] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-lg font-medium text-[#F5EFE6]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <picture className="contents">
      {webpBase && (
        <source
          type="image/webp"
          srcSet={`/assets/opt/${webpBase}-sm.webp 640w, /assets/opt/${webpBase}.webp 1280w`}
          sizes={sizes}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'low'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </picture>
  );
}
