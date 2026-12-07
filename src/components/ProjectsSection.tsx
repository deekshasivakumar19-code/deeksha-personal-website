import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Loader2, Maximize2, Sparkles, X } from 'lucide-react';
import { PROFILE_DATA, type ProjectItem } from '../data/profile';
import { fetchPortfolioInsight } from '../lib/aiInsights';
import { SectionBackground } from './SectionBackground';

const AI_ANGLES = [
  { id: 'architecture', label: 'Architecture & Stack' },
  { id: 'contribution', label: 'My Contribution' },
  { id: 'impact', label: 'Impact & Results' },
] as const;

type AiAngle = (typeof AI_ANGLES)[number]['id'];

function handleCardMove(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion) return;

  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  e.currentTarget.style.transform = `perspective(900px) rotateY(${px * 5}deg) rotateX(${-py * 5}deg) translateY(-3px)`;
}

function handleCardLeave(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.transform = '';
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [aiAngle, setAiAngle] = useState<AiAngle>('architecture');
  const [aiText, setAiText] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const runProjectAi = async (project: ProjectItem, angle: AiAngle) => {
    setSelectedProject(project);
    setAiAngle(angle);
    setAiText(null);
    setAiError(null);
    setAiLoading(true);
    try {
      const label = AI_ANGLES.find((a) => a.id === angle)?.label ?? angle;
      const result = await fetchPortfolioInsight('project', project.title, label);
      setAiText(result);
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : 'Unable to generate AI breakdown.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const openModalOnly = (project: ProjectItem) => {
    setSelectedProject(project);
    setAiText(null);
    setAiError(null);
    setAiLoading(false);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <SectionBackground variant="projects" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium tracking-wide text-indigo-300">
            03. Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Hackathon builds & real-world engineering.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-400">
            Applications built and shipped across national and inter-college
            hackathons, with AI-powered architecture and contribution breakdowns.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROFILE_DATA.projects.map((project) => (
              <article
                key={project.id}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                className="spotlight-card flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 sm:p-7 backdrop-blur-sm transition-[border-color,transform] duration-200 hover:border-indigo-400/40"
              >
                <div>
                  <p className="text-xs font-medium text-indigo-300">
                    {project.achievement}
                    <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                      ·
                    </span>
                    <span className="text-zinc-400">{project.date}</span>
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-400">{project.event}</p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {project.summary}
                  </p>

                  <p className="mt-4 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-zinc-400">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => openModalOnly(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#161622] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:border-indigo-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void runProjectAi(project, 'architecture')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-200 transition-colors duration-150 hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>AI Brief</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-2 text-xs font-medium text-white transition-all duration-150 hover:from-indigo-500 hover:to-violet-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#111118] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-indigo-300">
                  {selectedProject.achievement}
                  <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                    ·
                  </span>
                  <span className="text-zinc-400">{selectedProject.date}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{selectedProject.event}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive AI Project Explorer inside Modal */}
            <div className="mt-6 rounded-xl border border-indigo-400/25 bg-[#0C0C14] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AI Project Breakdown</span>
                </span>

                <div className="flex flex-wrap gap-1.5">
                  {AI_ANGLES.map((angle) => {
                    const active = aiAngle === angle.id && (aiText || aiLoading);
                    return (
                      <button
                        key={angle.id}
                        type="button"
                        disabled={aiLoading}
                        onClick={() => void runProjectAi(selectedProject, angle.id)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-indigo-600 text-white'
                            : 'border border-white/[0.1] bg-[#141420] text-zinc-300 hover:border-indigo-400/40 hover:text-white'
                        }`}
                      >
                        {angle.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {aiLoading ? (
                <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
                  <Loader2
                    className="h-4 w-4 animate-spin text-indigo-400"
                    aria-hidden="true"
                  />
                  <span>Synthesizing {selectedProject.title} breakdown…</span>
                </div>
              ) : aiError ? (
                <p className="mt-3 text-sm text-rose-300" role="alert">
                  {aiError}
                </p>
              ) : aiText ? (
                <p className="mt-3 text-sm leading-relaxed text-zinc-200 whitespace-pre-line">
                  {aiText}
                </p>
              ) : (
                <p className="mt-2.5 text-xs text-zinc-400">
                  Choose an angle above to generate a Gemini AI summary grounded
                  strictly in this project&apos;s verified LinkedIn record.
                </p>
              )}
            </div>

            <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-6 text-sm leading-relaxed text-zinc-300">
              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Overview
                </h4>
                <p className="mt-1.5">{selectedProject.summary}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  My Contribution
                </h4>
                <p className="mt-1.5">{selectedProject.contribution}</p>
              </div>

              {selectedProject.highlights && (
                <div>
                  <h4 className="font-display text-sm font-semibold text-white">
                    Key Capabilities
                  </h4>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {selectedProject.highlights.map((hl) => (
                      <li key={hl} className="text-zinc-300">
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.collaborators && (
                <div>
                  <h4 className="font-display text-sm font-semibold text-white">
                    Team & Collaborators
                  </h4>
                  <p className="mt-1.5 text-zinc-300">
                    {selectedProject.collaborators}
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Technologies
                </h4>
                <p className="mt-1.5 text-zinc-400">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="min-h-[40px] rounded-lg border border-white/[0.12] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
              >
                Close
              </button>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-medium text-white transition-all hover:from-indigo-500 hover:to-violet-500"
                >
                  <span>Open Live Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
