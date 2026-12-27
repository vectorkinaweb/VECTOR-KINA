import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.09] bg-[#07070A]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-[#07070A]/45 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 md:px-8">
        {/* Zone 1: Single-line brand mark + wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          aria-label="Vector Kina home"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <Logo />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? currentPath === '/'
                : link.href.startsWith('/#')
                  ? false
                  : currentPath === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleNavClick(e, '/contact')}
            className="hidden whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_22px_-8px_rgba(124,92,255,0.75)] transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 md:inline-flex"
          >
            Book a free call
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/25 hover:text-white md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090E]/95 px-5 pb-6 pt-4 backdrop-blur-2xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? currentPath === '/'
                  : !link.href.startsWith('/#') && currentPath === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-11 items-center rounded-xl px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.07] text-white'
                      : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <a
            href="/contact"
            onClick={(e) => handleNavClick(e, '/contact')}
            className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] text-sm font-semibold text-white"
          >
            Book a free call
          </a>
        </div>
      )}
    </header>
  );
}
