import { ArrowRight } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../config/siteConfig';
import { useScrollReveal } from '../hooks/useMotion';
import { MagneticLink } from './MagneticButton';
import { SocialIcon } from './SocialIcons';

interface FinalCtaBannerProps {
  onNavigate: (href: string) => void;
  heading?: string;
  subcopy?: string;
}

export function FinalCtaBanner({
  onNavigate,
  heading = 'Ready to fill your calendar?',
  subcopy = 'Share your brand, Instagram handle or idea. Vinay Kumar will reply personally with a clear plan and zero pushy sales talk.',
}: FinalCtaBannerProps) {
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
      <div
        ref={revealRef}
        className="vk-reveal vk-glass relative overflow-hidden rounded-[2rem] px-7 py-14 text-center md:px-14 md:py-20"
      >
        {/* Ambient banner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full opacity-40 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #7C5CFF, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full opacity-35 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #FF4D8D, transparent 70%)' }}
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="text-sm font-medium text-[#B7A4FF]">Start with a free demo</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
            {subcopy}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticLink href="/contact" onNavigate={onNavigate} variant="hero">
              <span>Get a free demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href={WHATSAPP_BASE_URL} external variant="secondary">
              <SocialIcon platform="whatsapp" className="h-4 w-4 text-[#3EE67C]" />
              <span>Chat on WhatsApp</span>
            </MagneticLink>
          </div>
        </div>
      </div>
    </section>
  );
}
