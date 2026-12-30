import type { ImgHTMLAttributes } from 'react';

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  sizes?: string;
}

export function getResponsiveSrcSet(src: string): string | undefined {
  if (!src.startsWith('/src/assets/images/') || !src.endsWith('.webp')) {
    return undefined;
  }
  const small = src.replace(/\.webp$/, '-600w.webp');
  return `${small} 600w, ${src} 960w`;
}

export function OptimizedImage({
  src,
  alt,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 480px',
  loading = 'lazy',
  decoding = 'async',
  width = 960,
  height = 716,
  ...rest
}: ResponsiveImageProps) {
  const srcSet = getResponsiveSrcSet(src);

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      {...rest}
    />
  );
}
