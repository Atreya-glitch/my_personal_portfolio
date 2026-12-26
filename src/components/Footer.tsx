import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-[#FAFAFA] border-t border-[#E5E5E0]">
      <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-semibold text-[#111110]">{PROFILE.name}</p>
          <p className="text-xs text-[#57534E] mt-1">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#57534E]"
        >
          <a href="#work" className="hover:text-[#111110] transition-colors">
            Work
          </a>
          <a href="#services" className="hover:text-[#111110] transition-colors">
            Services
          </a>
          <a href="#experience" className="hover:text-[#111110] transition-colors">
            Experience
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110] transition-colors"
          >
            Resume PDF
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#111110] transition-colors"
          >
            {PROFILE.email}
          </a>
          <a
            href={`tel:${PROFILE.phoneTel}`}
            className="font-mono text-xs hover:text-[#111110] transition-colors tabular-nums"
          >
            {PROFILE.phoneDisplay}
          </a>
        </nav>
      </div>
    </footer>
  );
}
