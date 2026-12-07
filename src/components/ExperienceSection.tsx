import { useState } from 'react';
import { motion } from 'motion/react';
import { Loader2, Sparkles, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { fetchPortfolioInsight } from '../lib/aiInsights';
import { SectionBackground } from './SectionBackground';

type FilterType = 'All' | 'Hackathon' | 'Simulation' | 'Workshop';

const TRAJECTORY_FOCUSES = [
  'Hackathon Progression',
  'Backend & API Engineering',
  'Data Analytics & Workshops',
];

function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [activeFocus, setActiveFocus] = useState<string | null>(null);
  const [synthesisText, setSynthesisText] = useState<string | null>(null);
  const [synthesisError, setSynthesisError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const filterTabs: FilterType[] = ['All', 'Hackathon', 'Simulation', 'Workshop'];

  const filteredExperiences =
    filter === 'All'
      ? PROFILE_DATA.experiences
      : PROFILE_DATA.experiences.filter((item) => item.category === filter);

  const synthesizeExperience = async (focus: string) => {
    setActiveFocus(focus);
    setSynthesisText(null);
    setSynthesisError(null);
    setLoading(true);
    try {
      const result = await fetchPortfolioInsight('experience', focus);
      setSynthesisText(result);
    } catch (err) {
      setSynthesisError(
        err instanceof Error ? err.message : 'Unable to synthesize timeline.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0B0B11] py-16 sm:py-20 lg:py-24"
    >
      <SectionBackground variant="experience" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium tracking-wide text-indigo-300">
                04. Experience & Education
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Hackathons, industry simulations & academic path.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 mr-1">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AI Synthesis:</span>
              </span>
              {TRAJECTORY_FOCUSES.map((focus) => {
                const active = activeFocus === focus;
                return (
                  <button
                    key={focus}
                    type="button"
                    disabled={loading}
                    onClick={() => void synthesizeExperience(focus)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      active
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                        : 'border border-white/[0.1] bg-[#111118]/90 text-zinc-300 hover:border-indigo-400/45 hover:text-white'
                    }`}
                  >
                    {focus}
                  </button>
                );
              })}
            </div>
          </div>

          {activeFocus && (
            <div
              aria-live="polite"
              className="mt-8 rounded-2xl border border-indigo-400/30 bg-[#111118]/95 p-6 backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-indigo-300">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>AI Journey Synthesis · {activeFocus}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFocus(null);
                    setSynthesisText(null);
                    setSynthesisError(null);
                  }}
                  aria-label="Close trajectory synthesis"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {loading ? (
                <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
                  <Loader2
                    className="h-4 w-4 animate-spin text-indigo-400"
                    aria-hidden="true"
                  />
                  <span>Synthesizing verified timeline for {activeFocus}…</span>
                </div>
              ) : synthesisError ? (
                <p className="mt-3 text-sm text-rose-300" role="alert">
                  {synthesisError}
                </p>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-zinc-200 whitespace-pre-line">
                  {synthesisText}
                </p>
              )}
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Hackathons, Simulations & Workshops */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  Practical Experience & Events
                </h3>

                <div
                  role="tablist"
                  aria-label="Filter experience by category"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111118]/90 p-1 backdrop-blur-sm"
                >
                  {filterTabs.map((tab) => {
                    const active = filter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilter(tab)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                          active
                            ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              <ol className="mt-6 space-y-4">
                {filteredExperiences.map((exp) => (
                  <li
                    key={exp.id}
                    onPointerMove={handleSpotlightMove}
                    className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-indigo-400/35"
                  >
                    <p className="text-xs font-medium text-indigo-300">
                      {exp.category}
                      <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                        ·
                      </span>
                      <span className="text-zinc-400">{exp.date}</span>
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-semibold text-white">
                      {exp.title}
                    </h4>
                    <p className="mt-0.5 text-sm text-zinc-400">{exp.organization}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {exp.description}
                    </p>
                    {exp.highlights && (
                      <p className="mt-3 border-t border-white/[0.08] pt-3 text-xs text-zinc-400">
                        {exp.highlights.join(' · ')}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: Education & Connected Ecosystem */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Education
                </h3>
                <ol className="mt-6 space-y-4">
                  {PROFILE_DATA.education.map((edu) => (
                    <li
                      key={edu.id}
                      onPointerMove={handleSpotlightMove}
                      className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-indigo-400/35"
                    >
                      <p className="font-mono text-xs text-indigo-300 tabular-nums">
                        {edu.period}
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-semibold text-white">
                        {edu.institution}
                      </h4>
                      <p className="mt-1 text-sm text-zinc-300">{edu.degree}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div
                onPointerMove={handleSpotlightMove}
                className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-indigo-400/35"
              >
                <h3 className="font-display text-lg font-semibold text-white">
                  Profile Workspace Apps
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Connected apps listed on Deeksha S&apos;s LinkedIn profile:
                </p>
                <p className="mt-4 border-t border-white/[0.08] pt-4 text-sm font-medium text-zinc-200">
                  {PROFILE_DATA.connectedApps.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
