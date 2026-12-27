import type { SocialPlatform } from '../config/siteConfig';

interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
}

/**
 * Inline SVG icons so footer links and floating WhatsApp CTA never break offline.
 */
export function SocialIcon({ platform, className = 'w-[18px] h-[18px]' }: SocialIconProps) {
  switch (platform) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.04 3C7.06 3 3 7.01 3 11.95c0 1.72.49 3.33 1.35 4.71L3 21l4.48-1.32a9.06 9.06 0 0 0 4.56 1.23c4.98 0 9.04-4.01 9.04-8.96C21.08 7.01 17.02 3 12.04 3Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.1 8.45c-.2-.45-.4-.46-.59-.47h-.5c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.13 0 1.26.92 2.47 1.05 2.64.13.17 1.78 2.83 4.39 3.85 2.17.85 2.61.68 3.08.64.47-.04 1.52-.62 1.74-1.22.21-.6.21-1.11.15-1.22-.06-.11-.24-.17-.5-.3-.26-.13-1.52-.75-1.76-.83-.24-.09-.41-.13-.58.13-.17.26-.66.83-.81 1-.15.17-.3.19-.56.06-.26-.13-1.09-.4-2.08-1.28-.77-.68-1.29-1.53-1.44-1.79-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.56-1.4-.79-1.92Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10.4 9.2L15.6 12l-5.2 2.8V9.2Z" fill="currentColor" />
        </svg>
      );
    case 'email':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5.2" width="18" height="13.6" rx="2.6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.8 6.4L12 12.6l8.2-6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'website':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="12" cy="12" rx="3.9" ry="8.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3.6 9.2h16.8M3.6 14.8h16.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M14.2 8.4h2.5V5h-2.5c-2.6 0-4.3 1.7-4.3 4.4V12H7.4v3.4h2.5V20h3.5v-4.6h2.8l.5-3.4h-3.3V9.5c0-.7.3-1.1.8-1.1Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.1 10.4v6.2M8.1 7.6v.1M11.9 16.6v-6.2m0 1.9c.6-1.2 1.8-2 3.1-2 1.9 0 2.9 1.2 2.9 3.4v2.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 4.8l14 14.4M19 4.8L5 19.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
