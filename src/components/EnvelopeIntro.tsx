import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MailOpen, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

interface EnvelopeIntroProps {
  open: boolean;
  onComplete: (scrollTarget?: string) => void;
}

const PARTICLES = [
  { left: '12%', top: '20%', size: 4, dur: '6.2s', px: '10px', py: '-20px', color: 'bg-indigo-400' },
  { left: '22%', top: '72%', size: 3, dur: '7.4s', px: '-12px', py: '-16px', color: 'bg-sky-400' },
  { left: '34%', top: '14%', size: 3, dur: '5.8s', px: '8px', py: '18px', color: 'bg-violet-400' },
  { left: '48%', top: '82%', size: 4, dur: '6.9s', px: '14px', py: '-22px', color: 'bg-indigo-300' },
  { left: '66%', top: '18%', size: 3, dur: '7.1s', px: '-10px', py: '16px', color: 'bg-sky-300' },
  { left: '78%', top: '68%', size: 4, dur: '6.4s', px: '-14px', py: '-18px', color: 'bg-violet-400' },
  { left: '88%', top: '28%', size: 3, dur: '5.6s', px: '10px', py: '-14px', color: 'bg-indigo-400' },
  { left: '16%', top: '46%', size: 2.5, dur: '6.8s', px: '12px', py: '12px', color: 'bg-sky-400' },
  { left: '84%', top: '48%', size: 2.5, dur: '7.6s', px: '-10px', py: '-14px', color: 'bg-indigo-300' },
  { left: '42%', top: '28%', size: 2.5, dur: '5.9s', px: '6px', py: '-14px', color: 'bg-sky-300' },
  { left: '58%', top: '76%', size: 3, dur: '6.3s', px: '-8px', py: '-16px', color: 'bg-violet-300' },
  { left: '28%', top: '84%', size: 2.5, dur: '7.2s', px: '10px', py: '-12px', color: 'bg-indigo-400' },
];

export function EnvelopeIntro({ open, onComplete }: EnvelopeIntroProps) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'revealed'>('closed');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) {
      setStage('closed');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onComplete]);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    window.setTimeout(
      () => {
        setStage('revealed');
      },
      reduceMotion ? 50 : 380
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="A Personal Introduction digital envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.985 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-[#07070C]/96 px-4 py-8 backdrop-blur-xl sm:px-6"
        >
          {/* Ambient Purple & Electric-Blue Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden"
          >
            <div className="aurora-drift absolute left-1/2 top-1/3 h-[440px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),rgba(56,189,248,0.1)_48%,transparent_72%)] blur-3xl" />
            <div className="aurora-drift absolute bottom-1/4 left-1/2 h-[320px] w-[460px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14),rgba(99,102,241,0.08)_50%,transparent_72%)] blur-3xl" />

            {/* Subtle Glowing Floating Particles */}
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className={`float-particle absolute rounded-full ${p.color}`}
                style={
                  {
                    left: p.left,
                    top: p.top,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    '--p-dur': p.dur,
                    '--px': p.px,
                    '--py': p.py,
                    boxShadow: '0 0 12px rgba(99,102,241,0.6)',
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Skip Intro Control */}
          <div className="fixed right-4 top-4 z-20 sm:right-8 sm:top-6">
            <button
              type="button"
              onClick={() => onComplete()}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#11111B]/80 px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md transition-colors duration-150 hover:border-indigo-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>Skip Intro</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Centerpiece Stage */}
          <div className="relative z-10 flex w-full max-w-xl flex-col items-center justify-center">
            {stage !== 'revealed' ? (
              <motion.div
                animate={
                  reduceMotion || stage !== 'closed'
                    ? { y: 0 }
                    : { y: [0, -8, 0] }
                }
                transition={
                  stage === 'closed'
                    ? { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.35 }
                }
                className="w-full max-w-[430px]"
                style={{ perspective: '1200px' }}
              >
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Open A Personal Introduction digital envelope"
                  className="group relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#07070C] rounded-2xl"
                >
                  {/* Envelope Back & Glass Body */}
                  <div className="relative h-[270px] w-full overflow-hidden rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-[#141425]/95 via-[#0E0F1B]/95 to-[#1A1332]/95 shadow-[0_28px_90px_-20px_rgba(99,102,241,0.45)] backdrop-blur-xl transition-all duration-300 group-hover:border-sky-400/50 group-hover:shadow-[0_32px_100px_-18px_rgba(56,189,248,0.4)] sm:h-[296px]">
                    {/* Inner Rising Letter Preview during Opening */}
                    <motion.div
                      initial={{ y: 90, opacity: 0 }}
                      animate={
                        stage === 'opening'
                          ? { y: -24, opacity: 1 }
                          : { y: 90, opacity: 0 }
                      }
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-5 top-6 bottom-6 rounded-xl border border-indigo-300/30 bg-gradient-to-b from-[#1A1B2E] to-[#11121F] p-5"
                    >
                      <p className="text-[11px] font-medium tracking-wide text-sky-300">
                        {PROFILE_DATA.name}
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-white">
                        A Personal Introduction
                      </p>
                    </motion.div>

                    {/* Geometric Envelope Pocket Seams (SVG) */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 430 296"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <defs>
                        <linearGradient id="envPocketGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="rgba(99,102,241,0.14)" />
                          <stop offset="50%" stopColor="rgba(17,17,28,0.85)" />
                          <stop offset="100%" stopColor="rgba(56,189,248,0.12)" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 40 L215 178 L430 40 L430 296 L0 296 Z"
                        fill="url(#envPocketGrad)"
                      />
                      <path
                        d="M0 40 L215 178 L430 40"
                        fill="none"
                        stroke="rgba(129,140,248,0.28)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M0 296 L158 142 M430 296 L272 142"
                        fill="none"
                        stroke="rgba(148,163,184,0.12)"
                        strokeWidth="1"
                      />
                    </svg>

                    {/* 3D Hinged Top Flap */}
                    <motion.div
                      animate={{
                        rotateX: stage === 'opening' ? -175 : 0,
                      }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        transformOrigin: 'top center',
                        transformStyle: 'preserve-3d',
                      }}
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[168px]"
                    >
                      <svg
                        viewBox="0 0 430 168"
                        preserveAspectRatio="none"
                        className="h-full w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
                      >
                        <defs>
                          <linearGradient id="envFlapGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#1B1B32" />
                            <stop offset="100%" stopColor="#121324" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 0 L430 0 L215 154 Z"
                          fill="url(#envFlapGrad)"
                          stroke="rgba(129,140,248,0.35)"
                          strokeWidth="1.2"
                        />
                      </svg>

                      {/* Glowing AI Monogram Seal */}
                      <div className="absolute left-1/2 top-[112px] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sky-300/45 bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 shadow-[0_0_28px_rgba(99,102,241,0.75)] transition-transform duration-300 group-hover:scale-105">
                        <span className="font-display text-sm font-semibold tracking-tight text-white">
                          DS
                        </span>
                      </div>
                    </motion.div>

                    {/* Front Envelope Typography */}
                    <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-6 text-center">
                      <p className="text-xs font-medium tracking-wide text-sky-300">
                        {PROFILE_DATA.name}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
                        A Personal Introduction
                      </h2>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors group-hover:text-sky-200">
                        <MailOpen className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                        <span>Click to open</span>
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ) : (
              /* Unfolded Digital Letter Stage */
              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ perspective: '1200px' }}
                className="w-full"
              >
                <motion.article
                  initial={{ rotateX: reduceMotion ? 0 : -16 }}
                  animate={{ rotateX: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="relative overflow-hidden rounded-2xl border border-indigo-400/30 bg-[#10101B]/95 p-7 shadow-[0_32px_100px_-24px_rgba(99,102,241,0.45)] backdrop-blur-xl sm:p-10"
                >
                  {/* Subtle Top Gradient Accent Line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400"
                  />

                  <p className="text-xs font-medium tracking-wide text-sky-300">
                    {PROFILE_DATA.name}
                    <span aria-hidden="true" className="mx-2 text-zinc-600">
                      ·
                    </span>
                    <span className="text-indigo-200">{PROFILE_DATA.institution}</span>
                  </p>

                  <h2 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    A Personal Introduction
                  </h2>

                  <div className="mt-5 space-y-4 border-t border-white/[0.08] pt-5 text-sm leading-relaxed tracking-[0.01em] text-zinc-200 sm:text-base">
                    <p>
                      Welcome. I&apos;m <strong className="font-semibold text-white">Deeksha S</strong>,
                      a Computer Science and Engineering student at PSN Engineering College
                      with a deep interest in Software Development and Artificial Intelligence.
                    </p>
                    <p className="text-zinc-300">
                      I enjoy turning curiosity into working technology—exploring Full-Stack
                      Development, Python, Google Cloud labs, and building AI-driven solutions
                      such as EdgeGuard AI, SensorTrust AI, and BankGuard across hackathons
                      and collaborative engineering projects.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-display text-sm font-medium text-indigo-300">
                        {PROFILE_DATA.motto}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {PROFILE_DATA.location}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onComplete('#assistant')}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-4 py-2.5 text-xs font-medium text-indigo-200 transition-colors duration-150 hover:border-sky-400/50 hover:bg-indigo-500/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ask AI Assistant</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onComplete()}
                        autoFocus
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(99,102,241,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10101B]"
                      >
                        <span>Explore My Portfolio</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
