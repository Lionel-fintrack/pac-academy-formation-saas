import { useId } from 'react';

export type Icon3DName =
  | 'sparkle'
  | 'code'
  | 'database'
  | 'git'
  | 'design'
  | 'cloud'
  | 'android'
  | 'rocket'
  | 'target'
  | 'calendar'
  | 'receipt'
  | 'store'
  | 'globe'
  | 'layers'
  | 'radio'
  | 'hammer'
  | 'users'
  | 'clock'
  | 'whatsapp'
  | 'laptop'
  | 'check'
  | 'info'
  | 'search'
  | 'settings'
  | 'cart'
  | 'megaphone'
  | 'chart'
  | 'gift'
  | 'card'
  | 'thumbsup';

interface Icon3DProps {
  name: Icon3DName;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'navy' | 'gold' | 'light';
  className?: string;
}

const sizeClasses: Record<NonNullable<Icon3DProps['size']>, string> = {
  xs: 'h-6 w-6',
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-14 w-14',
};

/**
 * Système d'icônes 3D volumétriques en SVG (palette bleu marine #0B1F4B,
 * saphir #2563EB, doré champagne #C6A45C et blanc nacré).
 */
export function Icon3D({
  name,
  size = 'md',
  tone = 'navy',
  className = '',
}: Icon3DProps) {
  const uid = useId().replace(/:/g, '');

  const baseTop =
    tone === 'gold'
      ? '#7DD3FC'
      : tone === 'light'
      ? '#FFFFFF'
      : '#1B3A7D';
  const baseMid =
    tone === 'gold'
      ? '#2563EB'
      : tone === 'light'
      ? '#EBF0F8'
      : '#0E2457';
  const baseBottom =
    tone === 'gold'
      ? '#1E3A8A'
      : tone === 'light'
      ? '#C9D4E6'
      : '#071433';
  const rimHighlight =
    tone === 'gold'
      ? 'rgba(255,255,255,0.75)'
      : tone === 'light'
      ? 'rgba(255,255,255,0.95)'
      : 'rgba(56,189,248,0.55)';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${sizeClasses[size]} ${className}`}
    >
      <defs>
        <linearGradient id={`ped-${uid}`} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={baseTop} />
          <stop offset="55%" stopColor={baseMid} />
          <stop offset="100%" stopColor={baseBottom} />
        </linearGradient>
        <linearGradient id={`ped-side-${uid}`} x1="0" y1="40" x2="0" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={baseMid} />
          <stop offset="100%" stopColor={baseBottom} />
        </linearGradient>
        <linearGradient id={`gloss-${uid}`} x1="32" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`gold-${uid}`} x1="18" y1="14" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`blue-${uid}`} x1="16" y1="14" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`white-${uid}`} x1="18" y1="14" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E6ECF6" />
          <stop offset="100%" stopColor="#B8C5DC" />
        </linearGradient>
        <linearGradient id={`green-${uid}`} x1="16" y1="12" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="45%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <filter id={`sh-${uid}`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor="#040B1F" floodOpacity="0.35" />
        </filter>
      </defs>

      <ellipse cx="32" cy="59" rx="22" ry="3.5" fill="#071433" fillOpacity="0.2" />
      <rect x="6" y="10" width="52" height="48" rx="14" fill={`url(#ped-side-${uid})`} />
      <rect
        x="6"
        y="5"
        width="52"
        height="49"
        rx="14"
        fill={`url(#ped-${uid})`}
        stroke={rimHighlight}
        strokeWidth="1.2"
      />
      <path
        d="M20 7.5H44C50.5 7.5 55.5 12.2 55.5 18.5C45 23 24 25.5 8.5 23V18.5C8.5 12.2 13.5 7.5 20 7.5Z"
        fill={`url(#gloss-${uid})`}
      />

      <g filter={`url(#sh-${uid})`}>
        {name === 'sparkle' && (
          <>
            <path d="M32 13L35.8 25.2L48 29L35.8 32.8L32 45L28.2 32.8L16 29L28.2 25.2L32 13Z" fill={`url(#gold-${uid})`} />
            <path d="M32 13L35.8 25.2L32 29V13Z" fill="#E0F2FE" fillOpacity="0.65" />
            <circle cx="44" cy="18" r="3.5" fill={`url(#white-${uid})`} />
            <circle cx="20" cy="40" r="2.5" fill={`url(#blue-${uid})`} />
          </>
        )}

        {name === 'search' && (
          <>
            <circle cx="28" cy="27" r="11" fill={`url(#blue-${uid})`} stroke={`url(#white-${uid})`} strokeWidth="3.5" />
            <circle cx="24.5" cy="23.5" r="3" fill="#FFFFFF" fillOpacity="0.5" />
            <path d="M36 35L46 45" stroke={`url(#gold-${uid})`} strokeWidth="5.5" strokeLinecap="round" />
          </>
        )}

        {name === 'settings' && (
          <>
            <circle cx="32" cy="30" r="14" fill={`url(#white-${uid})`} />
            <rect x="29" y="12" width="6" height="8" rx="2" fill={`url(#gold-${uid})`} />
            <rect x="29" y="40" width="6" height="8" rx="2" fill={`url(#gold-${uid})`} />
            <rect x="14" y="27" width="8" height="6" rx="2" fill={`url(#gold-${uid})`} />
            <rect x="42" y="27" width="8" height="6" rx="2" fill={`url(#gold-${uid})`} />
            <circle cx="32" cy="30" r="7" fill={`url(#blue-${uid})`} />
          </>
        )}

        {name === 'code' && (
          <>
            <rect x="13" y="16" width="38" height="27" rx="5" fill={`url(#white-${uid})`} />
            <rect x="13" y="16" width="38" height="7" rx="3.5" fill={`url(#blue-${uid})`} />
            <circle cx="18.5" cy="19.5" r="1.4" fill="#FFFFFF" />
            <circle cx="23" cy="19.5" r="1.4" fill="#BAE6FD" />
            <path
              d="M26 28.5L21 33L26 37.5M38 28.5L43 33L38 37.5M33.5 27L30.5 39"
              stroke={`url(#gold-${uid})`}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {name === 'database' && (
          <>
            <path d="M17 34V40C17 43.3 23.7 46 32 46C40.3 46 47 43.3 47 40V34H17Z" fill={`url(#blue-${uid})`} />
            <ellipse cx="32" cy="34" rx="15" ry="5.5" fill="#93C5FD" />
            <path d="M17 26V31.5C17 34.8 23.7 37.5 32 37.5C40.3 37.5 47 34.8 47 31.5V26H17Z" fill={`url(#gold-${uid})`} />
            <ellipse cx="32" cy="26" rx="15" ry="5.5" fill="#BAE6FD" />
            <path d="M17 18V23C17 26.3 23.7 29 32 29C40.3 29 47 26.3 47 23V18H17Z" fill={`url(#white-${uid})`} />
            <ellipse cx="32" cy="18" rx="15" ry="5.5" fill="#FFFFFF" />
            <circle cx="23" cy="18" r="1.6" fill="#2563EB" />
          </>
        )}

        {name === 'git' && (
          <>
            <path d="M23 22V39M41 25C41 31 32 30 23 35" stroke={`url(#white-${uid})`} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="23" cy="19" r="5" fill={`url(#gold-${uid})`} />
            <circle cx="23" cy="40" r="5" fill={`url(#blue-${uid})`} />
            <circle cx="41" cy="23" r="5" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'design' && (
          <>
            <rect x="15" y="19" width="26" height="23" rx="4" fill={`url(#white-${uid})`} />
            <rect x="23" y="14" width="26" height="22" rx="4" fill={`url(#blue-${uid})`} fillOpacity="0.95" />
            <rect x="27" y="19" width="12" height="2.8" rx="1.4" fill="#FFFFFF" />
            <rect x="27" y="24" width="17" height="2.4" rx="1.2" fill="#BFDBFE" />
            <path d="M27 38L44 21L49 26L32 43L25 45L27 38Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'cloud' && (
          <>
            <path
              d="M21 38H43.5C47.6 38 51 34.7 51 30.6C51 26.9 48.2 23.8 44.6 23.3C43.2 18 38.4 14 32.6 14C25.8 14 20.3 19.3 20 26C16.1 26.5 13 29.8 13 33.8C13 36.2 16.5 38 21 38Z"
              fill={`url(#white-${uid})`}
            />
            <path d="M32 23L39 31H34.5V43H29.5V31H25L32 23Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'cart' && (
          <>
            <path d="M14 19H19L23 36H43L47 23H21" stroke={`url(#white-${uid})`} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill={`url(#blue-${uid})`} />
            <circle cx="25" cy="42.5" r="3.6" fill={`url(#gold-${uid})`} />
            <circle cx="40" cy="42.5" r="3.6" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'megaphone' && (
          <>
            <path d="M16 26L44 16V42L16 32V26Z" fill={`url(#white-${uid})`} />
            <path d="M44 16L48 18V40L44 42V16Z" fill={`url(#gold-${uid})`} />
            <rect x="19" y="32" width="5.5" height="11" rx="2.5" fill={`url(#blue-${uid})`} />
          </>
        )}

        {name === 'chart' && (
          <>
            <rect x="16" y="33" width="7" height="12" rx="2.5" fill={`url(#white-${uid})`} />
            <rect x="28.5" y="25" width="7" height="20" rx="2.5" fill={`url(#blue-${uid})`} />
            <rect x="41" y="16" width="7" height="29" rx="2.5" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'gift' && (
          <>
            <rect x="16" y="26" width="32" height="19" rx="3.5" fill={`url(#blue-${uid})`} />
            <rect x="13" y="20" width="38" height="8" rx="3" fill={`url(#white-${uid})`} />
            <rect x="29.5" y="20" width="5" height="25" fill={`url(#gold-${uid})`} />
            <path d="M32 20C27 12 20 14 23 19.5C25 21 29.5 20 32 20ZM32 20C37 12 44 14 41 19.5C39 21 34.5 20 32 20Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'card' && (
          <>
            <rect x="13" y="19" width="38" height="25" rx="4.5" fill={`url(#white-${uid})`} />
            <rect x="13" y="24" width="38" height="6" fill={`url(#blue-${uid})`} />
            <rect x="18" y="35" width="11" height="4.5" rx="1.5" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'thumbsup' && (
          <>
            <rect x="14" y="28" width="8.5" height="17" rx="2.5" fill={`url(#blue-${uid})`} />
            <path d="M25 29L30 16C31.5 13 35.5 14 35.5 18V24H45C48 24 49.5 26.8 48.5 30L46 41C45.3 43.4 43.3 45 40.8 45H25V29Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'android' && (
          <>
            <rect x="21" y="12" width="22" height="36" rx="5" fill={`url(#white-${uid})`} />
            <rect x="23.5" y="16" width="17" height="26" rx="2.5" fill={`url(#blue-${uid})`} />
            <rect x="26" y="20" width="12" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.95" />
            <rect x="26" y="25.5" width="9" height="7" rx="1.5" fill={`url(#gold-${uid})`} />
            <rect x="26" y="34.5" width="12" height="2.4" rx="1.2" fill="#BFDBFE" />
            <circle cx="32" cy="45" r="1.5" fill="#0B1F4B" />
          </>
        )}

        {name === 'rocket' && (
          <>
            <path d="M22 33L16 39L24 39L26 35L22 33Z" fill={`url(#blue-${uid})`} />
            <path d="M42 33L48 39L40 39L38 35L42 33Z" fill={`url(#blue-${uid})`} />
            <path d="M32 12C38.5 17 41.5 24.5 41.5 35.5H22.5C22.5 24.5 25.5 17 32 12Z" fill={`url(#white-${uid})`} />
            <path d="M32 12C35.2 14.5 37.5 18 39 22H25C26.5 18 28.8 14.5 32 12Z" fill={`url(#gold-${uid})`} />
            <circle cx="32" cy="27.5" r="4.2" fill={`url(#blue-${uid})`} stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M27.5 36.5L32 46L36.5 36.5H27.5Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'target' && (
          <>
            <circle cx="31" cy="31" r="16" fill={`url(#white-${uid})`} />
            <circle cx="31" cy="31" r="11" fill={`url(#blue-${uid})`} />
            <circle cx="31" cy="31" r="5.5" fill={`url(#gold-${uid})`} />
            <path d="M31 31L46 16" stroke="#0B1F4B" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M43 13L46 16L49 19L45.5 20.5L41.5 16.5L43 13Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'calendar' && (
          <>
            <rect x="15" y="18" width="34" height="27" rx="5" fill={`url(#white-${uid})`} />
            <path d="M15 23C15 20.2 17.2 18 20 18H44C46.8 18 49 20.2 49 23V27H15V23Z" fill={`url(#blue-${uid})`} />
            <rect x="23" y="13" width="4" height="8" rx="2" fill={`url(#gold-${uid})`} />
            <rect x="37" y="13" width="4" height="8" rx="2" fill={`url(#gold-${uid})`} />
            <rect x="21" y="31.5" width="6" height="4.5" rx="1.2" fill={`url(#gold-${uid})`} />
            <rect x="29.5" y="31.5" width="6" height="4.5" rx="1.2" fill="#CBD5E1" />
            <rect x="38" y="31.5" width="5.5" height="4.5" rx="1.2" fill="#CBD5E1" />
            <rect x="21" y="38" width="6" height="4" rx="1.2" fill="#CBD5E1" />
            <rect x="29.5" y="38" width="6" height="4" rx="1.2" fill={`url(#blue-${uid})`} />
          </>
        )}

        {name === 'receipt' && (
          <>
            <path d="M19 14H42C43.7 14 45 15.3 45 17V44L41 41.5L37 44L33 41.5L29 44L25 41.5L21 44V17C21 15.3 20.2 14 19 14Z" fill={`url(#white-${uid})`} />
            <rect x="26" y="21" width="14" height="2.8" rx="1.4" fill={`url(#blue-${uid})`} />
            <rect x="26" y="27" width="14" height="2.4" rx="1.2" fill="#CBD5E1" />
            <rect x="26" y="32.5" width="9" height="2.4" rx="1.2" fill="#CBD5E1" />
            <circle cx="43" cy="36" r="7.5" fill={`url(#gold-${uid})`} />
            <path d="M40 36L42.3 38.2L46.5 33.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {name === 'store' && (
          <>
            <rect x="17" y="26" width="30" height="19" rx="3" fill={`url(#white-${uid})`} />
            <rect x="27" y="34" width="10" height="11" rx="2" fill={`url(#blue-${uid})`} />
            <path d="M14 27L18 16H46L50 27C47.5 30 43.5 30 41 27C38.5 30 34.5 30 32 27C29.5 30 25.5 30 23 27C20.5 30 16.5 30 14 27Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'globe' && (
          <>
            <circle cx="32" cy="30" r="15.5" fill={`url(#blue-${uid})`} />
            <ellipse cx="32" cy="30" rx="6.5" ry="15" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
            <path d="M17.5 26H46.5M17.5 34H46.5" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" />
            <path d="M14 38C18 45 45 27 50 21" stroke={`url(#gold-${uid})`} strokeWidth="3.2" strokeLinecap="round" />
          </>
        )}

        {name === 'layers' && (
          <>
            <path d="M32 31L48 39L32 47L16 39L32 31Z" fill={`url(#blue-${uid})`} />
            <path d="M32 22L48 30L32 38L16 30L32 22Z" fill={`url(#white-${uid})`} />
            <path d="M32 13L48 21L32 29L16 21L32 13Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'radio' && (
          <>
            <path d="M18 22C13.5 26.5 13.5 33.5 18 38M46 22C50.5 26.5 50.5 33.5 46 38" stroke={`url(#blue-${uid})`} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M23 25.5C20.5 28 20.5 32 23 34.5M41 25.5C43.5 28 43.5 32 41 34.5" stroke={`url(#white-${uid})`} strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="30" r="6.5" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'hammer' && (
          <>
            <path d="M20 42L37 25" stroke={`url(#white-${uid})`} strokeWidth="5" strokeLinecap="round" />
            <rect x="29" y="13" width="17" height="10" rx="3" transform="rotate(45 37.5 18)" fill={`url(#gold-${uid})`} />
            <circle cx="21" cy="41" r="3" fill={`url(#blue-${uid})`} />
          </>
        )}

        {name === 'users' && (
          <>
            <circle cx="39" cy="24" r="6" fill={`url(#blue-${uid})`} />
            <path d="M30 43C30 37.5 34 33 39 33C44 33 48 37.5 48 43H30Z" fill={`url(#blue-${uid})`} />
            <circle cx="26" cy="22" r="7" fill={`url(#gold-${uid})`} />
            <path d="M15 44C15 37 19.9 32 26 32C32.1 32 37 37 37 44H15Z" fill={`url(#white-${uid})`} />
          </>
        )}

        {name === 'clock' && (
          <>
            <circle cx="32" cy="30" r="16" fill={`url(#gold-${uid})`} />
            <circle cx="32" cy="30" r="12.5" fill={`url(#white-${uid})`} />
            <path d="M32 22V30L37.5 33.5" stroke="#0B1F4B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="30" r="2.2" fill={`url(#blue-${uid})`} />
          </>
        )}

        {name === 'whatsapp' && (
          <>
            <path
              d="M32 13C22.6 13 15 20.4 15 29.5C15 32.8 16 35.9 17.8 38.5L15.5 46L23.5 43.8C26 45.2 28.9 46 32 46C41.4 46 49 38.6 49 29.5C49 20.4 41.4 13 32 13Z"
              fill={`url(#green-${uid})`}
            />
            <path
              d="M25.5 23.5C26 22.8 26.8 22.8 27.4 23.1L29.5 24.8C30 25.3 30 26.1 29.6 26.7L28.7 28C29.8 30.2 31.6 31.9 33.8 33L35.1 32C35.7 31.6 36.5 31.7 37 32.2L38.7 34.1C39.2 34.7 39.1 35.6 38.5 36.1C36.8 37.5 34.1 37.9 30.8 35.9C27.2 33.7 24.8 30.2 24.3 27.1C24 25.6 24.6 24.4 25.5 23.5Z"
              fill="#FFFFFF"
            />
          </>
        )}

        {name === 'laptop' && (
          <>
            <rect x="17" y="16" width="30" height="21" rx="3.5" fill={`url(#white-${uid})`} />
            <rect x="20" y="19" width="24" height="15" rx="2" fill={`url(#blue-${uid})`} />
            <rect x="23" y="23" width="12" height="2.4" rx="1.2" fill="#FFFFFF" />
            <rect x="23" y="27.5" width="16" height="2.4" rx="1.2" fill={`url(#gold-${uid})`} />
            <path d="M12 39H52L49 44H15L12 39Z" fill={`url(#gold-${uid})`} />
          </>
        )}

        {name === 'check' && (
          <>
            <circle cx="32" cy="30" r="15" fill={`url(#gold-${uid})`} />
            <path d="M24.5 30.5L29.8 35.8L40 24.5" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {name === 'info' && (
          <>
            <circle cx="32" cy="30" r="15" fill={`url(#gold-${uid})`} />
            <circle cx="32" cy="22.5" r="2.6" fill="#FFFFFF" />
            <rect x="29.5" y="28" width="5" height="11" rx="2.5" fill="#FFFFFF" />
          </>
        )}
      </g>
    </svg>
  );
}
