interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-white/15 bg-white p-[3px] shadow-[0_4px_14px_-4px_rgba(0,0,0,0.65)]">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-12-27_at_9.48.13_AM_c5d5d429.jpeg"
          alt=""
          aria-hidden="true"
          width="30"
          height="30"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-white">
        Vector Kina
      </span>
    </span>
  );
}
