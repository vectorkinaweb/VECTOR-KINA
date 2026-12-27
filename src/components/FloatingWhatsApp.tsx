import { WHATSAPP_BASE_URL } from '../config/siteConfig';
import { SocialIcon } from './SocialIcons';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vector Kina on WhatsApp"
      data-testid="floating-whatsapp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#0D1A13]/90 text-[#3EE67C] shadow-[0_12px_32px_-8px_rgba(37,211,102,0.55)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/80 hover:bg-[#13291D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 md:bottom-7 md:right-7 md:h-14 md:w-14"
    >
      <SocialIcon platform="whatsapp" className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  );
}
