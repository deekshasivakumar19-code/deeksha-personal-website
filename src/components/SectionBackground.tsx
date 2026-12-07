import { useEffect, useRef } from 'react';

export type BackgroundVariant = 'skills' | 'projects' | 'experience' | 'certifications';

interface SectionBackgroundProps {
  variant: BackgroundVariant;
}

function SkillsMatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    let lastTime = 0;
    const pointer = { x: -9999, y: -9999 };

    interface GridDot {
      baseX: number;
      baseY: number;
      phase: number;
      color: string;
    }

    let dots: GridDot[] = [];
    const palette = ['99,102,241', '56,189,248', '139,92,246'];

    const setup = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = width < 768 ? 72 : 84;
      dots = [];
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          dots.push({
            baseX: x,
            baseY: y,
            phase: Math.random() * Math.PI * 2,
            color: palette[Math.floor(Math.random() * palette.length)],
          });
        }
      }
    };

    const draw = (t = 0) => {
      if (!reduceMotion && (!visible || document.hidden)) return;
      if (!reduceMotion) rafId = window.requestAnimationFrame(draw);
      if (!reduceMotion && t - lastTime < 38) return;
      lastTime = t;

      ctx.clearRect(0, 0, width, height);
      const time = t * 0.0011;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const driftX = reduceMotion ? 0 : Math.sin(time + d.phase) * 4;
        const driftY = reduceMotion ? 0 : Math.cos(time * 0.8 + d.phase) * 4;
        const px = d.baseX + driftX;
        const py = d.baseY + driftY;

        const distPointer = Math.hypot(px - pointer.x, py - pointer.y);
        const boost = distPointer < 190 ? (1 - distPointer / 190) * 0.65 : 0;

        ctx.fillStyle = `rgba(${d.color},${0.22 + boost})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.3 + boost * 1.8, 0, Math.PI * 2);
        ctx.fill();

        if (distPointer < 170) {
          ctx.strokeStyle = `rgba(99,102,241,${(1 - distPointer / 170) * 0.28})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    };

    setup();
    draw(0);

    const parent = canvas.parentElement;
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduceMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(draw);
      }
    });
    observer.observe(canvas);

    window.addEventListener('resize', setup);
    parent?.addEventListener('pointermove', onPointerMove);
    parent?.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', setup);
      parent?.removeEventListener('pointermove', onPointerMove);
      parent?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}

export function SectionBackground({ variant }: SectionBackgroundProps) {
  if (variant === 'skills') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-drift absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.14),transparent_70%)] blur-2xl" />
        <div className="aurora-drift absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1),transparent_70%)] blur-2xl" />
        <SkillsMatrixCanvas />
      </div>
    );
  }

  if (variant === 'projects') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-drift absolute left-1/3 top-0 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.13),rgba(99,102,241,0.05)_50%,transparent_72%)] blur-2xl" />
        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120 H340 L400 180 H820 L880 120 H1200"
            fill="none"
            stroke="rgba(99,102,241,0.18)"
            strokeWidth="1"
          />
          <path
            d="M0 120 H340 L400 180 H820 L880 120 H1200"
            fill="none"
            stroke="rgba(129,140,248,0.65)"
            strokeWidth="1.5"
            className="pulse-dash"
          />
          <path
            d="M0 460 H260 L320 400 H760 L820 460 H1200"
            fill="none"
            stroke="rgba(139,92,246,0.16)"
            strokeWidth="1"
          />
          <path
            d="M0 460 H260 L320 400 H760 L820 460 H1200"
            fill="none"
            stroke="rgba(56,189,248,0.55)"
            strokeWidth="1.5"
            className="pulse-dash"
            style={{ animationDelay: '-3.5s' }}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'experience') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-drift absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12),transparent_70%)] blur-2xl" />
        <div className="aurora-drift absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_70%)] blur-2xl" />
        <svg
          className="wave-float absolute inset-0 h-full w-[112%] opacity-25"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
        >
          <path
            d="M-40 180 C240 90, 480 270, 760 170 C960 100, 1100 190, 1260 130"
            fill="none"
            stroke="rgba(99,102,241,0.35)"
            strokeWidth="1.2"
          />
          <path
            d="M-40 340 C260 420, 520 260, 820 350 C1020 410, 1140 300, 1260 360"
            fill="none"
            stroke="rgba(56,189,248,0.28)"
            strokeWidth="1.2"
          />
          <path
            d="M-40 500 C300 440, 560 550, 880 460 C1040 420, 1140 480, 1260 440"
            fill="none"
            stroke="rgba(139,92,246,0.25)"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="aurora-drift absolute left-1/2 top-1/2 h-[420px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12),rgba(56,189,248,0.05)_50%,transparent_72%)] blur-2xl" />
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="cert-lattice"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M40 0 L80 40 L40 80 L0 40 Z"
              fill="none"
              stroke="rgba(129,140,248,0.22)"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="1200" height="500" fill="url(#cert-lattice)" />
        <path
          d="M120 80 L480 440 M720 40 L1080 400"
          fill="none"
          stroke="rgba(56,189,248,0.45)"
          strokeWidth="1.2"
          className="pulse-dash"
        />
      </svg>
    </div>
  );
}
