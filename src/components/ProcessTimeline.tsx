import { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/work';
import { usePrefersReducedMotion } from '../hooks/useMotion';

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.82;
      const end = vh * 0.25;
      const raw = (start - rect.top) / Math.max(1, rect.height + (start - end) * 0.3);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  return (
    <section
      id="process"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#B7A4FF]">How we work</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
          A calm, four-step path from audit to booked calendar
        </h2>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          No messy hand-offs or silent weeks. Every project follows the same clear rhythm so you
          always know what is shipping next.
        </p>
      </div>

      <div ref={containerRef} className="relative mt-14 max-w-4xl pl-10 md:pl-14">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[15px] top-2 w-[2px] rounded-full bg-white/[0.08] md:left-[19px]"
        />
        {/* Animated self-drawing gradient line (transform: scaleY only) */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[15px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#7C5CFF] via-[#B85CE6] to-[#FF4D8D]"
          style={{
            transform: `scaleY(${progress})`,
            willChange: 'transform',
          }}
        />

        <ol className="space-y-8 md:space-y-10">
          {PROCESS_STEPS.map((step, idx) => {
            const threshold = idx / PROCESS_STEPS.length;
            const active = progress >= threshold * 0.85;
            return (
              <li key={step.number} className="relative">
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[32px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 md:-left-[42px] md:h-5 md:w-5 ${
                    active
                      ? 'border-[#B7A4FF] bg-[#7C5CFF] shadow-[0_0_18px_rgba(124,92,255,0.75)]'
                      : 'border-white/20 bg-[#0D0D13]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                      active ? 'bg-white' : 'bg-zinc-600'
                    }`}
                  />
                </span>

                <div className="vk-glass rounded-2xl p-6 transition-colors duration-300 md:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white md:text-2xl">
                      <span className="mr-2.5 font-mono text-sm font-medium tabular-nums text-[#B7A4FF]">
                        {step.number}.
                      </span>
                      {step.title}
                    </h3>
                    <span className="text-xs font-medium text-zinc-400">{step.deliverable}</span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
