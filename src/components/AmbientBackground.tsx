import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';

/**
 * Ambient deep obsidian backdrop with slowly drifting violet & hot-pink gradient orbs
 * and a compositor-only custom cursor glow on desktop devices.
 */
export function AmbientBackground() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const glow = glowRef.current;
    if (!glow) return;

    let rafId = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let curX = targetX;
    let curY = targetY;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.style.opacity = '1';
    };

    const onLeave = () => {
      glow.style.opacity = '0';
    };

    const loop = () => {
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      glow.style.transform = `translate3d(${(curX - 240).toFixed(1)}px, ${(curY - 240).toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle drifting violet & hot-pink orbs */}
      <div
        className="vk-orb-a absolute -left-32 -top-28 h-[520px] w-[520px] rounded-full opacity-28 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #7C5CFF 0%, rgba(124,92,255,0) 70%)' }}
      />
      <div
        className="vk-orb-b absolute -right-36 top-[18%] h-[480px] w-[480px] rounded-full opacity-22 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF4D8D 0%, rgba(255,77,141,0) 70%)' }}
      />
      <div
        className="vk-orb-c absolute bottom-[-160px] left-[28%] h-[460px] w-[460px] rounded-full opacity-18 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #7C5CFF 0%, #FF4D8D 45%, rgba(7,7,10,0) 72%)' }}
      />

      {/* Quiet architectural grid */}
      <div className="vk-grid-overlay absolute inset-0" />

      {/* Custom cursor glow on desktop */}
      {!reduced && (
        <div
          ref={glowRef}
          className="fixed left-0 top-0 hidden h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500 lg:block"
          style={{
            background:
              'radial-gradient(circle, rgba(124,92,255,0.14) 0%, rgba(255,77,141,0.06) 35%, transparent 70%)',
            willChange: 'transform',
          }}
        />
      )}
    </div>
  );
}
