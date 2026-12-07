import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/profile';

function handleSpotlightMove(e: React.PointerEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-indigo-300">
              01. About
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Turning curiosity into practical software.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed tracking-[0.01em] text-zinc-300">
              {PROFILE_DATA.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-6 font-display text-lg font-medium tracking-tight text-indigo-300">
              {PROFILE_DATA.motto}
            </p>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {PROFILE_DATA.highlights.map((item) => (
              <div
                key={item.title}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#111118] p-6 transition-colors duration-200 hover:border-indigo-400/35"
              >
                <p className="text-xs font-medium tracking-wide text-indigo-300">
                  {item.kicker}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
