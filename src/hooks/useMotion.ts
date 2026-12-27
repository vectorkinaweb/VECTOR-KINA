import { useEffect, useRef, useState, type RefObject, type MouseEvent } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

/**
 * Adds fade-and-rise reveal when an element enters the viewport.
 * Immediately visible if reduced motion is preferred or if already above fold.
 */
export function useScrollReveal<T extends HTMLElement>(threshold = 0.14): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      el.classList.add('vk-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('vk-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  return ref;
}

/**
 * Smooth animated counter triggered when entering viewport.
 */
export function useAnimatedCounter(target: number, durationMs = 1100): {
  ref: RefObject<HTMLDivElement | null>;
  count: number;
} {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reduced) {
      setCount(target);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / durationMs);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          setCount(0);
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs, reduced]);

  return { ref, count };
}

/**
 * Updates CSS custom properties for hover spotlight + subtle 3D tilt on desktop.
 */
export function useCardTilt(maxDeg = 4) {
  const reduced = usePrefersReducedMotion();

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -maxDeg * 2;
    const ry = ((x / rect.width) - 0.5) * maxDeg * 2;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`;
  };

  const onMouseLeave = (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    el.style.transform = '';
  };

  return { onMouseMove, onMouseLeave };
}

/**
 * Subtle magnetic button pull on pointer hover.
 */
export function useMagnetic(strength = 0.22) {
  const reduced = usePrefersReducedMotion();

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = '';
  };

  return { onMouseMove, onMouseLeave };
}
