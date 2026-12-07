import { PROFILE_DATA } from '../data/profile';

export function Marquee() {
  const repeated = [...PROFILE_DATA.marqueeItems, ...PROFILE_DATA.marqueeItems];

  return (
    <div
      aria-label="Milestones and technical focus areas"
      className="overflow-hidden border-b border-white/[0.08] bg-[#0D0D14] py-3.5"
    >
      <div className="marquee-track items-center gap-6 text-xs font-medium tracking-wide text-zinc-400 sm:text-sm">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span className="transition-colors duration-200 hover:text-indigo-300">
              {item}
            </span>
            <span aria-hidden="true" className="text-indigo-400/50">
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
