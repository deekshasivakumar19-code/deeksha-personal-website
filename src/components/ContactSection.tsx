import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE_DATA.linkedinUrl);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = PROFILE_DATA.linkedinUrl;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/[0.08] bg-[#111118] p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12"
        >
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wide text-indigo-300">
              07. Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
              Connect with {PROFILE_DATA.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              Open to opportunities to learn from real-world challenges,
              collaborate on software and AI projects, and grow through practical
              experience.
            </p>
            <p className="mt-4 text-sm text-zinc-400">
              {PROFILE_DATA.institution}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              {PROFILE_DATA.location}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              {PROFILE_DATA.connections}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-0 lg:shrink-0">
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-violet-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111118]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyUrl}
              aria-live="polite"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#161622] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-indigo-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111118]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  <span>Copied URL</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                  <span>Copy LinkedIn URL</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
