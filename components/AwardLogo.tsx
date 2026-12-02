'use client';

import React from 'react';
import { AwardItem } from '@/lib/types';

interface AwardLogoProps {
  award: Pick<AwardItem, 'imagePath' | 'logoBackground' | 'name'>;
  /** 'tile' = large showcase frame, 'chip' = small inline badge */
  size?: 'tile' | 'chip';
  className?: string;
}

/**
 * Renders an award's official institution logo with the right backdrop:
 *  - light: dark artwork (e.g. Filmfare wordmark) on a premium ivory plate
 *  - dark:  self-contained badges (SIIMA, crests) shown as-is
 *  - cover: photographic trophies (Nandi) shown full-bleed
 */
export const AwardLogo: React.FC<AwardLogoProps> = ({ award, size = 'tile', className = '' }) => {
  const variant = award.logoBackground ?? 'dark';
  const src = award.imagePath ?? '/images/awards/official/national-film-awards.png';

  if (size === 'chip') {
    return (
      <span
        className={`inline-flex flex-shrink-0 items-center justify-center w-10 h-10 rounded-lg overflow-hidden ring-1 ring-amber-400/30 ${
          variant === 'light' ? 'bg-gradient-to-b from-white to-amber-50 p-1' : variant === 'cover' ? '' : 'bg-black p-0.5'
        } ${className}`}
      >
        <img
          src={src}
          alt={award.name}
          className={variant === 'cover' ? 'w-full h-full object-cover' : 'max-w-full max-h-full object-contain'}
        />
      </span>
    );
  }

  if (variant === 'cover') {
    return (
      <div className={`relative w-full h-full ${className}`}>
        <img src={src} alt={award.name} className="absolute inset-0 w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center ${
        variant === 'light'
          ? 'bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#f6f1e4_70%,#e9dfc6_100%)]'
          : 'bg-[radial-gradient(ellipse_at_center,#1f1a12_0%,#0d0d0f_75%)]'
      } ${className}`}
    >
      <img
        src={src}
        alt={award.name}
        className="max-h-[70%] max-w-[70%] object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)] group-hover:scale-105 transition-transform duration-300"
      />
    </div>
  );
};
