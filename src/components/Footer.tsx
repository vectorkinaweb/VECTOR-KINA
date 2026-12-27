import {
  SOCIAL_LABELS,
  SOCIAL_LINKS,
  STUDIO_CITY,
  STUDIO_EMAIL,
  STUDIO_FOUNDER,
  WHATSAPP_LOCAL_NUMBER,
} from '../config/siteConfig';
import { getVisibleSocialLinks } from '../utils/whatsapp';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (href: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const visibleSocials = getVisibleSocialLinks(SOCIAL_LINKS);
  const year = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="relative z-10 mt-24 border-t border-white/[0.08] bg-[#07070A]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.1fr] md:items-start">
          {/* Brand */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="Vector Kina home"
              className="inline-block"
            >
              <Logo />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Vector Kina, a freelancing company by {STUDIO_FOUNDER}. Helping Delhi brands, creators
              and beauty businesses grow with content, search and software.
            </p>
            <p className="text-xs text-zinc-500">
              <span>{STUDIO_CITY}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="tabular-nums">+91 {WHATSAPP_LOCAL_NUMBER}</span>
            </p>
          </div>

          {/* Quick links to all four pages */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Pages</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-400">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social icons rendered dynamically from SOCIAL_LINKS */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Connect</h2>
            <div
              className="mt-4 flex flex-wrap items-center gap-3"
              data-testid="footer-social-links"
            >
              {visibleSocials.map(({ platform, url }) => {
                const label = SOCIAL_LABELS[platform];
                const isMailto = url.startsWith('mailto:');
                return (
                  <a
                    key={platform}
                    href={url}
                    target={isMailto ? undefined : '_blank'}
                    rel={isMailto ? undefined : 'noopener noreferrer'}
                    aria-label={`${label} — Vector Kina`}
                    title={label}
                    className="vk-glass inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C5CFF]/60 hover:text-white hover:shadow-[0_0_24px_-4px_rgba(124,92,255,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <SocialIcon platform={platform} className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="transition-colors hover:text-zinc-300"
              >
                {STUDIO_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Vector Kina. All rights reserved.</p>
          <p>Run by {STUDIO_FOUNDER} · Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
