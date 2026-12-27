import {
  ArrowUpRight,
  Calendar,
  Heart,
  MapPin,
  MessageCircle,
  Play,
  Star,
  TrendingUp,
} from 'lucide-react';
import type { PortfolioItem } from '../data/work';

interface MockWindowProps {
  item: PortfolioItem;
  className?: string;
}

/**
 * Pure CSS-gradient stylised browser and phone mockups (zero external images).
 */
export function MockWindow({ item, className = '' }: MockWindowProps) {
  if (item.frame === 'phone') {
    return (
      <div
        className={`relative mx-auto flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-t-[20px] p-5 ${className}`}
        style={{
          background:
            item.variant === 'nail-reel'
              ? 'radial-gradient(circle at 30% 20%, rgba(255,77,141,0.38), rgba(124,92,255,0.22) 48%, #0C0C13 92%)'
              : 'radial-gradient(circle at 70% 20%, rgba(124,92,255,0.4), rgba(255,77,141,0.16) 50%, #0C0C13 92%)',
        }}
      >
        <div className="relative flex h-full w-[176px] flex-col overflow-hidden rounded-[26px] border border-white/18 bg-[#0B0B11] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)]">
          {/* Speaker notch */}
          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/15" />

          {item.variant === 'nail-reel' ? (
            <div
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[18px] p-3"
              style={{
                background:
                  'linear-gradient(155deg, #2D122C 0%, #6D286B 34%, #FF4D8D 78%, #FFB4CE 100%)',
              }}
            >
              <div className="flex items-center justify-between text-[9px] font-semibold text-white/90">
                <span>REEL · 0:22</span>
                <span>9:16 HD</span>
              </div>

              <div className="flex flex-col items-center gap-2 py-1">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-md">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                </div>
                <p className="max-w-[116px] text-center font-display text-[11px] font-bold leading-snug text-white">
                  Chrome Gel Set
                </p>
              </div>

              <div className="flex items-end justify-between gap-2 rounded-xl bg-black/45 p-2 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-semibold text-white">@velvettips.delhi</p>
                  <p className="text-[8px] text-white/75">DM “NAILS” to book</p>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-[8px] text-white">
                  <Heart className="h-3 w-3 fill-[#FF4D8D] text-[#FF4D8D]" />
                  <span className="tabular-nums">4.8K</span>
                </div>
              </div>
            </div>
          ) : (
            <div
              className="flex flex-1 flex-col justify-between rounded-[18px] p-3"
              style={{
                background:
                  'linear-gradient(165deg, #171429 0%, #100E1B 58%, #1C1324 100%)',
              }}
            >
              <div>
                <div className="flex items-center justify-between text-[9px] text-zinc-400">
                  <span className="font-semibold text-white">Kala Lounge</span>
                  <Calendar className="h-3 w-3 text-[#B7A4FF]" />
                </div>
                <p className="mt-2 font-display text-[11px] font-bold text-white">
                  Pick your slot
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[8px] font-medium">
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] py-1.5 text-zinc-300">
                    11:00
                  </span>
                  <span className="rounded-lg bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] py-1.5 text-white">
                    1:30
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] py-1.5 text-zinc-300">
                    4:00
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
                  <p className="text-[9px] font-semibold text-white">Hair Spa &amp; Blowout</p>
                  <p className="text-[8px] tabular-nums text-zinc-400">45 min · ₹1,800</p>
                </div>
                <div className="rounded-lg bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] py-1.5 text-center text-[9px] font-semibold text-white">
                  Confirm Booking
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-t-[20px] p-4 pb-0 ${className}`}
      style={{
        background:
          item.variant === 'makeup-website'
            ? 'radial-gradient(circle at 20% 25%, rgba(255,77,141,0.34), rgba(124,92,255,0.18) 52%, #0B0B11 95%)'
            : item.variant === 'spa-landing'
              ? 'radial-gradient(circle at 80% 20%, rgba(124,92,255,0.3), rgba(56,189,248,0.14) 48%, #0B0B11 95%)'
              : item.variant === 'youtube-dashboard'
                ? 'radial-gradient(circle at 18% 80%, rgba(255,77,141,0.28), rgba(124,92,255,0.2) 50%, #0B0B11 95%)'
                : 'radial-gradient(circle at 75% 80%, rgba(16,185,129,0.22), rgba(124,92,255,0.24) 48%, #0B0B11 95%)',
      }}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-[#0D0D14]/95 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]">
        {/* Minimal browser chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>
          <div className="h-3 w-32 rounded-full bg-white/[0.06]" />
          <div className="w-8" />
        </div>

        {/* Variant body */}
        {item.variant === 'makeup-website' && (
          <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] gap-3 p-4">
            <div className="flex flex-col justify-center">
              <span className="text-[8px] font-semibold tracking-wider text-[#FF85B3]">
                BRIDAL &amp; GLAM · DELHI
              </span>
              <p className="mt-1.5 font-display text-sm font-bold leading-snug text-white">
                Soft-glam artistry made for timeless wedding photos
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-gradient-to-r from-[#FF4D8D] to-[#7C5CFF] px-2.5 py-1 text-[8px] font-semibold text-white">
                  Reserve Date
                </span>
                <span className="text-[8px] text-zinc-400">Lookbook</span>
              </div>
            </div>
            <div
              className="rounded-xl border border-white/10"
              style={{
                background:
                  'linear-gradient(160deg, #4B1D3F 0%, #8E2C62 45%, #FF4D8D 100%)',
              }}
            >
              <div className="flex h-full flex-col justify-end p-2.5">
                <span className="text-[8px] font-medium text-white/90">HD Bridal Package</span>
                <span className="text-[7px] text-white/70">Rajouri Garden</span>
              </div>
            </div>
          </div>
        )}

        {item.variant === 'spa-landing' && (
          <div className="flex flex-1 flex-col justify-between p-4">
            <div
              className="flex flex-1 flex-col justify-center rounded-xl border border-white/10 px-3.5 py-3"
              style={{
                background:
                  'linear-gradient(125deg, #16182B 0%, #2C2258 55%, #5C3F8C 100%)',
              }}
            >
              <span className="text-[8px] font-medium text-[#C8BCFF]">SVARA BOTANICAL SPA</span>
              <p className="mt-1 font-display text-sm font-bold leading-tight text-white">
                Quiet recovery rituals in West Delhi
              </p>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {['Aromatherapy', 'Deep Tissue', 'Glow Facial'].map((svc, idx) => (
                <div
                  key={svc}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-2"
                >
                  <p className="truncate text-[8px] font-semibold text-white">{svc}</p>
                  <p className="mt-0.5 text-[7px] tabular-nums text-zinc-400">
                    {idx === 0 ? '60 min' : idx === 1 ? '75 min' : '50 min'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.variant === 'youtube-dashboard' && (
          <div className="flex flex-1 flex-col justify-between p-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2">
                <p className="text-[7px] text-zinc-400">Views (90d)</p>
                <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-white">
                  184.2K
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2">
                <p className="text-[7px] text-zinc-400">Avg CTR</p>
                <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#FF85B3]">
                  8.4%
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2">
                <p className="text-[7px] text-zinc-400">Watch hrs</p>
                <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#B7A4FF]">
                  6,420
                </p>
              </div>
            </div>

            <div className="mt-3 flex h-24 items-end gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 pb-2.5 pt-4">
              {[28, 36, 32, 48, 56, 52, 72, 81, 78, 96].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background:
                      i >= 7
                        ? 'linear-gradient(180deg, #FF4D8D 0%, #7C5CFF 100%)'
                        : 'linear-gradient(180deg, rgba(124,92,255,0.65) 0%, rgba(124,92,255,0.18) 100%)',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {item.variant === 'google-rankings' && (
          <div className="flex flex-1 flex-col justify-between p-4">
            <div className="flex items-center justify-between rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-3 py-2">
              <div className="flex items-center gap-1.5 text-[9px] font-semibold text-emerald-300">
                <MapPin className="h-3 w-3" />
                <span>Local Pack · West Delhi</span>
              </div>
              <div className="flex items-center gap-0.5 text-[8px] font-semibold text-emerald-200">
                <TrendingUp className="h-3 w-3" />
                <span className="tabular-nums">+14 top-3</span>
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5 text-[8px]">
              {[
                { kw: 'bridal makeup rajouri garden', pos: '#1', star: '4.9' },
                { kw: 'best nail studio janakpuri', pos: '#2', star: '4.8' },
                { kw: 'luxury day spa west delhi', pos: '#1', star: '4.9' },
              ].map((row) => (
                <div
                  key={row.kw}
                  className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5"
                >
                  <span className="truncate pr-2 text-zinc-300">{row.kw}</span>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    <span className="inline-flex items-center gap-0.5 text-amber-300">
                      <Star className="h-2.5 w-2.5 fill-current" />
                      {row.star}
                    </span>
                    <span className="font-mono font-semibold text-[#B7A4FF]">{row.pos}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Compact decorative preview card icons used inside the hero floating notifications.
 */
export function HeroNotificationCards() {
  return (
    <div className="relative flex flex-col gap-4 lg:min-h-[420px] lg:justify-center">
      {/* Subtle aura behind floating cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full opacity-35 blur-[95px]"
        style={{ background: 'linear-gradient(135deg, #7C5CFF 0%, #FF4D8D 100%)' }}
      />

      {/* Card 1: Booking notification */}
      <div className="vk-glass-strong vk-float-1 relative z-10 rounded-2xl p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] lg:ml-6 lg:max-w-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C5CFF]/30 to-[#FF4D8D]/25 text-[#B7A4FF]">
              <Calendar className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">New bridal booking</p>
              <p className="text-xs text-zinc-300/85">Rajouri Garden · 14 Nov · 5:00 AM</p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-zinc-200">
          “Saw your portfolio website and want to lock the HD bridal trial.”
        </p>
      </div>

      {/* Card 2: Instagram lead alert */}
      <div className="vk-glass-strong vk-float-2 relative z-10 rounded-2xl p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] lg:ml-auto lg:max-w-sm">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF4D8D]/30 to-[#7C5CFF]/20 text-[#FF85B3]">
            <MessageCircle className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">Instagram DM lead</p>
            <p className="truncate text-xs text-zinc-300/85">From your gel-nails reel · Janakpuri</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-zinc-200">
          <span>Reply window: 2 mins</span>
          <span className="font-semibold text-[#FF85B3]">WhatsApp sent</span>
        </div>
      </div>

      {/* Card 3: Five-star review */}
      <div className="vk-glass-strong vk-float-3 relative z-10 rounded-2xl p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] lg:ml-10 lg:max-w-xs">
        <div className="flex items-center gap-1 text-[#FFB84D]" aria-label="Five star review">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ))}
        </div>
        <p className="mt-2.5 text-sm font-medium leading-snug text-white">
          “Bookings doubled within a month of the new site and reel strategy.”
        </p>
        <p className="mt-1.5 text-xs text-zinc-400">Salon Owner · West Delhi</p>
      </div>
    </div>
  );
}
