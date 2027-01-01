import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Logo officiel de PROJECT ACHIEVEMENT CONSULTING ACADEMY.
 * Cadrage circulaire net pour masquer le fond noir d'angle et préserver
 * l'anneau doré sur fond clair comme sur fond bleu marine.
 */
export function BrandLogo({ variant = 'light', size = 'sm' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const dimension =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'md'
      ? 'h-12 w-12'
      : size === 'lg'
      ? 'h-16 w-16'
      : 'h-20 w-20 sm:h-24 sm:w-24';
  const hasCustomLogo = siteConfig.brand.logoUrl.trim().length > 0 && !imgFailed;

  if (hasCustomLogo) {
    return (
      <span
        className={`inline-flex ${dimension} shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#040B1F] ring-1 ${
          variant === 'dark' ? 'ring-[#C6A45C]/60' : 'ring-[#0B1F4B]/20'
        }`}
      >
        <img
          src={siteConfig.brand.logoUrl}
          alt={siteConfig.brand.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-[104%] w-[104%] max-w-none object-cover object-center"
        />
      </span>
    );
  }

  const bg = variant === 'dark' ? '#C6A45C' : '#0B1F4B';
  const fg = variant === 'dark' ? '#0B1F4B' : '#FFFFFF';
  const accent = variant === 'dark' ? '#0B1F4B' : '#C6A45C';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${dimension} shrink-0`}
    >
      <rect width="40" height="40" rx="20" fill={bg} />
      <path
        d="M12.5 27.5V13.5H18.5C21 13.5 22.6 15 22.6 17.4C22.6 19.8 21 21.3 18.5 21.3H15.2V27.5H12.5ZM15.2 19H18.2C19.3 19 20 18.4 20 17.4C20 16.4 19.3 15.8 18.2 15.8H15.2V19Z"
        fill={fg}
      />
      <path
        d="M21.2 27.5L25.8 13.5H28.3L31 21.7L28.5 22.5L27 17.6L25.5 22.5H27.9L28.6 24.8H24.8L23.9 27.5H21.2Z"
        fill={accent}
      />
    </svg>
  );
}
