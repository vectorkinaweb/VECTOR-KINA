import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/work';
import { usePrefersReducedMotion } from '../hooks/useMotion';

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Client testimonials"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#FF85B3]">Client feedback</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
            Trusted by founders across West Delhi
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="vk-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="vk-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="vk-glass relative mt-10 overflow-hidden rounded-3xl p-7 md:p-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-[90px]"
          style={{ background: 'radial-gradient(circle, #FF4D8D, transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl" key={current.id}>
            <div className="flex items-center gap-1 text-[#FFB84D]" aria-label="Rated 5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>

            <blockquote className="mt-5 font-display text-xl font-medium leading-relaxed tracking-[-0.015em] text-white md:text-2xl">
              “{current.quote}”
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
              <span className="font-semibold text-white">{current.author}</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-400">
                {current.role}, {current.business}
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-400">{current.location}</span>
            </div>
          </div>

          <div className="shrink-0 md:text-right">
            <p className="text-xs font-medium text-zinc-500">Observed result</p>
            <p className="mt-1 font-display text-lg font-bold text-vk-gradient">{current.result}</p>
          </div>
        </div>

        {/* Selector dots */}
        <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
          {TESTIMONIALS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show review from ${item.author}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-8 bg-gradient-to-r from-[#7C5CFF] to-[#FF4D8D]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
