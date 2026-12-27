import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/work';
import { filterPortfolioItems } from '../utils/whatsapp';
import { useCardTilt } from '../hooks/useMotion';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { MockWindow } from '../components/MockWindow';

interface WorkPageProps {
  onNavigate: (href: string) => void;
}

function WorkCard({
  item,
  onSelect,
}: {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
}) {
  const tilt = useCardTilt(3);

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      {...tilt}
      className="vk-glass vk-card-hover group flex w-full flex-col overflow-hidden rounded-[22px] text-left focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <div className="relative w-full overflow-hidden">
        <MockWindow item={item} />

        {/* Hover/focus reveal overlay */}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#07070A]/95 via-[#07070A]/75 to-transparent p-5 opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-visible:opacity-100">
          <p className="text-xs leading-relaxed text-zinc-200">{item.summary}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#FF85B3]">
            View concept details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs text-zinc-400">
            {item.clientType} · {item.location}
          </p>
          <h2 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-white">
            {item.title}
          </h2>
        </div>

        <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs font-semibold text-[#C8BCFF]">
          {item.outcome}
        </p>
      </div>
    </button>
  );
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [category, setCategory] = useState<PortfolioCategory>('All');
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const visibleItems = filterPortfolioItems(PORTFOLIO_ITEMS, category);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  return (
    <div className="vk-page-enter">
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 md:px-8 md:pt-20">
        <p className="text-sm font-medium text-[#FF85B3]">Selected sample work</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
          Websites, reels, apps and search systems in{' '}
          <span className="text-vk-gradient">action.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
          Stylised previews crafted purely with CSS gradients — showing how Vector Kina packages
          beauty studios, creators and local Delhi businesses to stand out and win enquiries.
        </p>

        {/* Functional segmented category filter */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="vk-glass inline-flex flex-wrap gap-1 rounded-xl p-1"
          >
            {PORTFOLIO_CATEGORIES.map((tab) => {
              const active = tab === category;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'All Work' : tab}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-zinc-400 tabular-nums" data-testid="work-count">
            Showing {visibleItems.length} of {PORTFOLIO_ITEMS.length} projects
          </p>
        </div>
      </section>

      {/* Grid of 6 CSS-gradient mock browser & phone windows */}
      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <WorkCard key={item.id} item={item} onSelect={setSelected} />
          ))}
        </div>
      </section>

      {/* Native accessible dialog preview */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
        className="vk-glass-strong m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl p-0 text-white backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        {selected && (
          <div>
            <div className="relative">
              <MockWindow item={selected} />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/85"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <p className="text-xs text-zinc-400">
                {selected.clientType} · {selected.location}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-white">
                {selected.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{selected.summary}</p>
              <p className="mt-4 text-sm font-semibold text-vk-gradient">{selected.outcome}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`/contact?service=${encodeURIComponent(selected.serviceId)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelected(null);
                    onNavigate(`/contact?service=${encodeURIComponent(selected.serviceId)}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  <span>Build something like this</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="vk-glass rounded-full px-5 py-2.5 text-sm font-medium text-zinc-300 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>

      <FinalCtaBanner
        onNavigate={onNavigate}
        heading="Want your brand featured here next?"
        subcopy="Tell us what you offer and who you want to reach in Delhi. We will send a custom direction straight to your WhatsApp."
      />
    </div>
  );
}
