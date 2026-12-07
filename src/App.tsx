/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { AiAssistant } from './components/AiAssistant';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const INTRO_STORAGE_KEY = 'deeksha_portfolio_intro_seen';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  const handleCompleteIntro = useCallback((scrollTarget?: string) => {
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    setShowIntro(false);

    if (scrollTarget) {
      window.setTimeout(() => {
        const el = document.querySelector(scrollTarget);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 420);
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090D] text-[#F4F4F6]">
        <EnvelopeIntro open={showIntro} onComplete={handleCompleteIntro} />
        <CursorGlow />

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(99,102,241,0.16),rgba(124,58,237,0.06)_50%,transparent_100%)]"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Hero />
            <Marquee />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <CertificationsSection />
            <AiAssistant />
            <ContactSection />
          </main>
          <Footer onReplayIntro={handleReplayIntro} />
        </div>
      </div>
    </MotionConfig>
  );
}
