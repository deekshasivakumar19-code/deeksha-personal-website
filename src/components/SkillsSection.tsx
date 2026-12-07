import { useState } from 'react';
import { motion } from 'motion/react';
import { Loader2, Sparkles, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { fetchPortfolioInsight } from '../lib/aiInsights';
import { SectionBackground } from './SectionBackground';

function handleSpotlightMove(e: React.PointerEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [insightText, setInsightText] = useState<string | null>(null);
  const [insightError, setInsightError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const categories = ['All', ...PROFILE_DATA.skillGroups.map((g) => g.category)];

  const visibleGroups =
    selectedCategory === 'All'
      ? PROFILE_DATA.skillGroups
      : PROFILE_DATA.skillGroups.filter((g) => g.category === selectedCategory);

  const analyzeSkill = async (skill: string) => {
    setActiveSkill(skill);
    setInsightText(null);
    setInsightError(null);
    setLoading(true);
    try {
      const result = await fetchPortfolioInsight('skill', skill);
      setInsightText(result);
    } catch (err) {
      setInsightError(
        err instanceof Error ? err.message : 'Unable to analyze skill right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0B0B11] py-16 sm:py-20 lg:py-24"
    >
      <SectionBackground variant="skills" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium tracking-wide text-indigo-300">
                02. Skills & Tools
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Technical foundation and hands-on stack.
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Select any skill below to generate an AI-grounded breakdown of
                where Deeksha applied it across her projects and credentials.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#111118]/90 p-1 backdrop-blur-sm"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      active
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {activeSkill && (
            <div
              aria-live="polite"
              className="mt-8 rounded-2xl border border-indigo-400/30 bg-[#111118]/95 p-6 backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-indigo-300">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>AI Skill Evidence · {activeSkill}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSkill(null);
                    setInsightText(null);
                    setInsightError(null);
                  }}
                  aria-label="Close skill analysis"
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
                  <span>Mapping verified LinkedIn evidence for {activeSkill}…</span>
                </div>
              ) : insightError ? (
                <p className="mt-3 text-sm text-rose-300" role="alert">
                  {insightError}
                </p>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-zinc-200 whitespace-pre-line">
                  {insightText}
                </p>
              )}
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleGroups.map((group) => (
              <div
                key={group.category}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 sm:p-7 backdrop-blur-sm transition-colors duration-200 hover:border-indigo-400/35"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {group.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                  {group.items.map((skill) => {
                    const isSelected = activeSkill === skill;
                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          onClick={() => void analyzeSkill(skill)}
                          className={`group flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                            isSelected
                              ? 'bg-indigo-500/15 text-indigo-200'
                              : 'text-zinc-200 hover:bg-white/[0.04] hover:text-indigo-200'
                          }`}
                        >
                          <span>{skill}</span>
                          <Sparkles
                            className={`h-3.5 w-3.5 shrink-0 transition-opacity duration-150 ${
                              isSelected
                                ? 'text-indigo-300 opacity-100'
                                : 'text-indigo-400 opacity-0 group-hover:opacity-100'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
