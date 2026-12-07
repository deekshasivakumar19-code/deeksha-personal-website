import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Loader2, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { fetchPortfolioInsight } from '../lib/aiInsights';
import { SectionBackground } from './SectionBackground';

function handleSpotlightMove(e: React.PointerEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function CertificationsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [aiInsights, setAiInsights] = useState<Record<string, string>>({});
  const [aiErrors, setAiErrors] = useState<Record<string, string>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [openInsightId, setOpenInsightId] = useState<string | null>(null);

  const copyCredential = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const toggleAiInsight = async (id: string, title: string) => {
    if (openInsightId === id) {
      setOpenInsightId(null);
      return;
    }

    setOpenInsightId(id);
    if (aiInsights[id]) {
      return;
    }

    setLoadingId(id);
    setAiErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

    try {
      const result = await fetchPortfolioInsight('certification', title);
      setAiInsights((prev) => ({ ...prev, [id]: result }));
    } catch (err) {
      setAiErrors((prev) => ({
        ...prev,
        [id]:
          err instanceof Error
            ? err.message
            : 'Unable to load credential insight.',
      }));
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-b border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <SectionBackground variant="certifications" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium tracking-wide text-indigo-300">
            05. Licenses & Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Verified credentials & job simulations.
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Use AI Context on any credential card to inspect how it connects to
            Deeksha&apos;s verified projects and Computer Science focus.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROFILE_DATA.certifications.map((cert) => {
              const isOpen = openInsightId === cert.id;
              const isLoading = loadingId === cert.id;
              const insight = aiInsights[cert.id];
              const error = aiErrors[cert.id];

              return (
                <div
                  key={cert.id}
                  onPointerMove={handleSpotlightMove}
                  className="spotlight-card flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-indigo-400/35"
                >
                  <div>
                    <p className="text-xs font-medium text-indigo-300">
                      {cert.issuer}
                      <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                        ·
                      </span>
                      <span className="text-zinc-400">{cert.issuedDate}</span>
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
                      {cert.title}
                    </h3>

                    {isOpen && (
                      <div
                        aria-live="polite"
                        className="mt-4 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-zinc-300"
                      >
                        {isLoading ? (
                          <div className="flex items-center gap-2 text-zinc-400">
                            <Loader2
                              className="h-4 w-4 animate-spin text-indigo-400"
                              aria-hidden="true"
                            />
                            <span>Analyzing credential alignment…</span>
                          </div>
                        ) : error ? (
                          <p className="text-rose-300" role="alert">
                            {error}
                          </p>
                        ) : (
                          <p className="whitespace-pre-line">{insight}</p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    {cert.credentialId ? (
                      <span className="truncate font-mono text-xs text-zinc-400 tabular-nums max-w-[200px] sm:max-w-[240px]">
                        ID: {cert.credentialId}
                      </span>
                    ) : (
                      <span className="text-xs text-zinc-400">
                        Certificate of Completion
                      </span>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void toggleAiInsight(cert.id, cert.title)}
                        aria-expanded={isOpen}
                        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                          isOpen
                            ? 'border-indigo-400/50 bg-indigo-500/15 text-indigo-200'
                            : 'border-indigo-400/25 bg-indigo-500/10 text-indigo-200 hover:border-indigo-400/50 hover:text-white'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isOpen ? 'Hide AI Context' : 'AI Context'}</span>
                      </button>

                      {cert.credentialId && (
                        <button
                          type="button"
                          onClick={() => copyCredential(cert.id, cert.credentialId!)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#161622] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-indigo-400/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                          {copiedId === cert.id ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-indigo-300"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy
                                className="h-3.5 w-3.5 text-zinc-400"
                                aria-hidden="true"
                              />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
