import type { ReactNode } from 'react';
import { useMagnetic } from '../hooks/useMotion';

interface MagneticLinkProps {
  href: string;
  onNavigate?: (href: string) => void;
  variant?: 'hero' | 'primary' | 'secondary';
  className?: string;
  children: ReactNode;
  external?: boolean;
  ariaLabel?: string;
}

export function MagneticLink({
  href,
  onNavigate,
  variant = 'primary',
  className = '',
  children,
  external = false,
  ariaLabel,
}: MagneticLinkProps) {
  const magnetic = useMagnetic(0.18);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (external || !onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  if (variant === 'hero') {
    return (
      <a
        href={href}
        onClick={handleClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        {...magnetic}
        className={`vk-gradient-border-btn inline-block whitespace-nowrap shrink-0 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      >
        <span className="vk-gradient-border-btn-inner px-6 py-3.5 text-sm font-semibold tracking-[-0.01em]">
          {children}
        </span>
      </a>
    );
  }

  if (variant === 'primary') {
    return (
      <a
        href={href}
        onClick={handleClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        {...magnetic}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(124,92,255,0.6)] transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      {...magnetic}
      className={`vk-glass inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-sm font-semibold text-[#F5F5FA] transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
    >
      {children}
    </a>
  );
}
