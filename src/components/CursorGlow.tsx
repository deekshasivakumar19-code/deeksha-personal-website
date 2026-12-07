import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = glowRef.current;
    if (!canHover || reduceMotion || !el) return;

    let targetX = -600;
    let targetY = -600;
    let curX = -600;
    let curY = -600;
    let running = false;
    let rafId = 0;

    const loop = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      el.style.transform = `translate3d(${curX - 240}px, ${curY - 240}px, 0)`;

      if (Math.abs(targetX - curX) + Math.abs(targetY - curY) > 0.5) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(loop);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[480px] w-[480px] rounded-full opacity-40 blur-3xl"
      style={{
        transform: 'translate3d(-600px, -600px, 0)',
        background:
          'radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(124,58,237,0.08) 45%, transparent 72%)',
      }}
    />
  );
}
