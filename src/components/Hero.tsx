import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { MeshCanvas } from './MeshCanvas';

const HERO_IMAGE_SRC = '/src/assets/images/hero_abstract_sculpture_1796622859123.jpg';

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [charCount, setCharCount] = useState(words[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || words.length === 0) return;

    const currentWord = words[index] ?? '';
    let delay = 85;

    if (deleting) {
      delay = charCount === currentWord.length ? 1900 : 42;
    } else {
      delay = charCount === currentWord.length ? 1800 : 80;
    }

    const timer = window.setTimeout(() => {
      if (deleting) {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setDeleting(false);
          setIndex((i) => (i + 1) % words.length);
        }
      } else {
        if (charCount < currentWord.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, index, words]);

  return (words[index] ?? '').slice(0, charCount);
}

function handleMagneticMove(e: React.PointerEvent<HTMLElement>) {
  if (window.matchMedia('(hover: none)').matches) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const dx = (e.clientX - rect.left - rect.width / 2) * 0.2;
  const dy = (e.clientY - rect.top - rect.height / 2) * 0.28;
  e.currentTarget.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
}

function handleMagneticLeave(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.transform = '';
}

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const typedRole = useTypewriter(PROFILE_DATA.typingRoles);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] py-14 sm:py-20 lg:py-24"
    >
      <MeshCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-indigo-300">
              {PROFILE_DATA.institution}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              <span className="text-zinc-400">{PROFILE_DATA.location}</span>
            </p>

            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE_DATA.name}
            </h1>

            <p className="mt-4 font-display text-xl font-medium text-zinc-200 sm:text-2xl">
              <span>{PROFILE_DATA.headline} · </span>
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">
                {typedRole}
              </span>
              <span className="caret-blink ml-0.5 text-indigo-400" aria-hidden="true">
                |
              </span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed tracking-[0.01em] text-zinc-300">
              {PROFILE_DATA.aboutParagraphs[0]} Exploring Full-Stack
              Development, Python, Google Cloud Platform labs, and AI agent
              engineering.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-[background,transform] duration-150 hover:from-indigo-500 hover:to-violet-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090D]"
              >
                <span>Explore Projects</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#assistant"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-5 py-2.5 text-sm font-medium text-indigo-200 transition-[border-color,background,transform] duration-150 hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090D]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Ask AI Assistant</span>
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#111118] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-[border-color,color,transform] duration-150 hover:border-white/25 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090D]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[360px] sm:w-[360px]">
              {/* Outer orbital ring */}
              <div
                aria-hidden="true"
                style={{ '--orbit-duration': '34s' } as React.CSSProperties}
                className="orbit-ring absolute inset-0 rounded-full border border-indigo-400/20"
              >
                <span className="orbit-chip absolute -top-3 left-1/2 -translate-x-1/2 rounded-md border border-indigo-400/30 bg-[#111118]/95 px-2.5 py-1 text-xs font-medium text-indigo-200 whitespace-nowrap">
                  Python
                </span>
                <span className="orbit-chip absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-md border border-sky-400/30 bg-[#111118]/95 px-2.5 py-1 text-xs font-medium text-sky-200 whitespace-nowrap">
                  GCP Labs
                </span>
              </div>

              {/* Inner orbital ring */}
              <div
                aria-hidden="true"
                style={{ '--orbit-duration': '24s' } as React.CSSProperties}
                className="orbit-ring-reverse absolute inset-7 rounded-full border border-violet-400/20"
              >
                <span className="orbit-chip absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border border-violet-400/30 bg-[#111118]/95 px-2.5 py-1 text-xs font-medium text-violet-200 whitespace-nowrap">
                  Full-Stack
                </span>
                <span className="orbit-chip absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 rounded-md border border-indigo-400/30 bg-[#111118]/95 px-2.5 py-1 text-xs font-medium text-indigo-200 whitespace-nowrap">
                  AI / ADK
                </span>
              </div>

              {/* Central visual frame */}
              <div className="relative h-48 w-48 overflow-hidden rounded-full border border-white/[0.14] bg-gradient-to-br from-[#16162A] via-[#0F101B] to-[#1D1536] sm:h-52 sm:w-52">
                {!imageError ? (
                  <img
                    src={HERO_IMAGE_SRC}
                    alt="Abstract dark obsidian and indigo sculptural composition representing Deeksha S's engineering portfolio"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover opacity-90"
                  />
                ) : null}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#09090D]/45 backdrop-blur-[1px]">
                  <span className="font-display text-3xl font-semibold tracking-tight text-white">
                    DS
                  </span>
                  <span className="mt-1 text-xs tracking-wide text-indigo-200/90">
                    CSE · 2024–2028
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column Stats Row below hero split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-4 sm:gap-6"
        >
          {PROFILE_DATA.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-white/[0.07] bg-[#111118]/80 px-5 py-4">
              <div className="font-display text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-zinc-400 sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
