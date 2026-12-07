import { PROFILE_DATA } from '../data/profile';

interface FooterProps {
  onReplayIntro?: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-sm text-zinc-400 sm:flex-row sm:items-center lg:px-8">
        <p>
          © 2026 {PROFILE_DATA.name}
          <span aria-hidden="true" className="mx-2 text-zinc-600">
            ·
          </span>
          <span>{PROFILE_DATA.location}</span>
        </p>

        <div className="flex flex-wrap items-center gap-6">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="transition-colors duration-200 hover:text-indigo-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
            >
              Replay Intro
            </button>
          )}
          <a
            href={PROFILE_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
