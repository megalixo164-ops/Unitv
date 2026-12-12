import React, { useEffect, useState } from 'react';

export interface BlogCoverImageProps {
  webp480: string;
  webp960: string;
  fallbackSrc: string;
  alt: string;
  width?: number;
  height?: number;
  sizes: string;
  variant: 'featured' | 'card' | 'hero';
  priority?: 'high' | 'auto';
  className?: string;
  hoverZoom?: boolean;
}

/**
 * Enforces consistent, centered, whitespace-free framing for all current and future blog covers:
 * - "card" grids always use a unified 16:9 (aspect-video) frame:
 *   - Standard widescreen covers (ratio 1.50..1.98) fill edge-to-edge cleanly via object-cover.
 *   - Extra-wide panoramic or taller/square covers automatically render a soft blurred ambient
 *     backdrop from the same image behind the centered object-contain cover so no stark white
 *     bars appear and no banner text is ever cropped.
 * - "featured" and "hero" slots lock cleanly to the cover's exact natural aspect ratio and bleed
 *   1% edge-to-edge inside the rounded frame to eliminate baked PNG corner artifacts.
 */
export const BlogCoverImage: React.FC<BlogCoverImageProps> = ({
  webp480,
  webp960,
  fallbackSrc,
  alt,
  width = 960,
  height = 540,
  sizes,
  variant,
  priority = 'auto',
  className = '',
  hoverZoom = false,
}) => {
  const [dims, setDims] = useState<{ w: number; h: number }>({
    w: width > 0 ? width : 960,
    h: height > 0 ? height : 540,
  });

  useEffect(() => {
    setDims({
      w: width > 0 ? width : 960,
      h: height > 0 ? height : 540,
    });
  }, [width, height, fallbackSrc]);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth > 0 && naturalHeight > 0) {
      setDims((prev) =>
        prev.w === naturalWidth && prev.h === naturalHeight
          ? prev
          : { w: naturalWidth, h: naturalHeight }
      );
    }
  };

  const ratio = dims.h > 0 ? dims.w / dims.h : 16 / 9;
  const isCard = variant === 'card';
  const fitsCardFullBleed = ratio >= 1.5 && ratio <= 1.98;
  const useAmbientFill = isCard && !fitsCardFullBleed;

  const hoverScaleClass = hoverZoom
    ? 'group-hover:scale-[1.03] transition-transform duration-300'
    : '';

  const imgFitClass = useAmbientFill
    ? `relative z-10 w-full h-full object-contain object-center ${hoverScaleClass}`
    : isCard
      ? `w-full h-full object-cover object-center scale-[1.02] ${hoverScaleClass}`
      : `w-full h-full object-cover object-center scale-[1.02] ${hoverScaleClass}`;

  const srcSet = `${webp480} 480w, ${webp960} ${width > 0 ? width : 960}w`;

  return (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center bg-slate-100 ${
        isCard ? 'aspect-video' : ''
      } ${className}`}
      style={isCard ? undefined : { aspectRatio: `${dims.w} / ${dims.h}` }}
    >
      {useAmbientFill && (
        <img
          src={webp480 || fallbackSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center scale-125 blur-xl opacity-90 pointer-events-none select-none"
        />
      )}

      <picture className="relative z-10 w-full h-full flex items-center justify-center">
        <source srcSet={srcSet} sizes={sizes} type="image/webp" />
        <img
          src={fallbackSrc}
          alt={alt}
          width={width}
          height={height}
          fetchPriority={priority === 'high' ? 'high' : undefined}
          loading={priority === 'high' ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={handleLoad}
          className={imgFitClass}
        />
      </picture>
    </div>
  );
};

export default BlogCoverImage;
