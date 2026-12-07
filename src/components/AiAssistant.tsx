import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

interface ChatTurn {
  id: string;
  question: string;
  answer?: string;
  error?: string;
}

const SUGGESTED_QUESTIONS = [
  "Summarize Deeksha's hackathon projects",
  'Tell me about EdgeGuard AI and Team Zenvora',
  'What certifications and job simulations has she completed?',
  'What technologies and cloud tools does she work with?',
];

export function AiAssistant() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([]);

  const askQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setInput('');
    setLoading(true);
    setTurns((prev) => [...prev, { id, question }]);

    try {
      const response = await fetch('/api/portfolio-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });

      const data = (await response.json()) as {
        answer?: string;
        error?: string;
      };

      if (!response.ok || !data.answer) {
        setTurns((prev) =>
          prev.map((t) =>
            t.id === id
              ? {
                  ...t,
                  error:
                    data.error ||
                    'Unable to reach the portfolio assistant right now.',
                }
              : t
          )
        );
      } else {
        setTurns((prev) =>
          prev.map((t) => (t.id === id ? { ...t, answer: data.answer } : t))
        );
      }
    } catch {
      setTurns((prev) =>
        prev.map((t) =>
          t.id === id
            ? {
                ...t,
                error: 'Network error while contacting the portfolio assistant.',
              }
            : t
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void askQuestion(input);
  };

  return (
    <section
      id="assistant"
      className="border-b border-white/[0.08] bg-[#0B0B11] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-indigo-300">
              06. Interactive Portfolio AI
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ask about {PROFILE_DATA.name}&apos;s background.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              Ask questions about projects, hackathons, certifications,
              education, or skills. Responses are grounded strictly in verified
              details from Deeksha&apos;s LinkedIn profile without guessing
              missing information.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => void askQuestion(prompt)}
                  className="rounded-lg border border-white/[0.1] bg-[#111118] px-3 py-2 text-left text-xs font-medium text-zinc-300 transition-colors duration-150 hover:border-indigo-400/45 hover:text-white disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111118] p-6 sm:p-7">
              <div className="min-h-[220px] max-h-[380px] space-y-5 overflow-y-auto pr-1">
                {turns.length === 0 ? (
                  <div className="flex h-[220px] flex-col items-center justify-center text-center">
                    <Sparkles
                      className="h-6 w-6 text-indigo-400"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-base font-medium text-white">
                      Ready for questions
                    </p>
                    <p className="mt-1 max-w-sm text-sm text-zinc-400">
                      Select a suggested prompt or ask your own question below.
                    </p>
                  </div>
                ) : (
                  turns.map((turn) => (
                    <div
                      key={turn.id}
                      className="space-y-2.5 border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="text-xs font-medium text-indigo-300">
                        Question
                      </p>
                      <p className="text-sm font-medium text-white">
                        {turn.question}
                      </p>

                      {turn.answer ? (
                        <div className="pt-1 text-sm leading-relaxed text-zinc-300 whitespace-pre-line">
                          {turn.answer}
                        </div>
                      ) : turn.error ? (
                        <p className="pt-1 text-sm text-rose-300" role="alert">
                          {turn.error}
                        </p>
                      ) : (
                        <div className="flex items-center gap-2 pt-1 text-sm text-zinc-400">
                          <Loader2
                            className="h-4 w-4 animate-spin text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>Checking profile details…</span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-5 sm:flex-row"
              >
                <label htmlFor="portfolio-ai-input" className="sr-only">
                  Ask a question about Deeksha S
                </label>
                <input
                  id="portfolio-ai-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  placeholder="Ask about SensorTrust AI, Google ADK, or skills…"
                  className="min-h-[44px] flex-1 rounded-xl border border-white/[0.12] bg-[#09090D] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:from-indigo-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span>{loading ? 'Sending…' : 'Ask'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
