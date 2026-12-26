import { useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { PROFILE, PROOF_METRICS, PROJECTS } from '../data/portfolio';
import { ScreenshotFrame } from './ProjectVisual';

const HERO_PREVIEWS = [
  {
    id: 'prehire',
    tab: 'PreHire',
    title: 'PreHire · AI Mock Interviewer',
    meta: 'React · FastAPI · LangChain · AWS',
    src: '/assets/aistudio/Screenshot_2026-12-26_122147_684c9026.png',
    alt: 'PreHire live AI interview room screenshot showing an interviewer prompt card and user microphone interface',
  },
  {
    id: 'hirrd',
    tab: 'Hirrd',
    title: 'Hirrd · Dual-Role Job Portal',
    meta: 'React · Supabase · Clerk · Adzuna API',
    src: '/assets/aistudio/Screenshot_2026-12-16_150006_8b73ae5a.png',
    alt: 'Hirrd dark-themed tech job portal hero screen',
  },
];

interface HeroProps {
  onOpenProjectById: (id: string) => void;
}

export function Hero({ onOpenProjectById }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_PREVIEWS[activeIndex];

  const handleOpenPreview = () => {
    const exists = PROJECTS.some((p) => p.id === current.id);
    if (exists) {
      onOpenProjectById(current.id);
    }
  };

  return (
    <section id="top" className="pt-12 pb-16 md:pt-16 md:pb-20 border-b border-[#E5E5E0]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Split-screen hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#57534E] mb-4">
              <span>{PROFILE.role}</span>
              <span className="mx-2 text-[#C8C6BE]" aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111110] text-balance">
              Engineering reliable web apps &amp; AI products.
            </h1>

            <p className="mt-5 text-base md:text-[17px] leading-[1.65] text-[#57534E] max-w-[54ch]">
              I help startups, founders, and small teams design, build, and launch production-ready
              full-stack applications with React, Next.js, Node.js, FastAPI, and modern LLM
              workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#111110] bg-white border border-[#E5E5E0] hover:bg-[#F3F3F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                View Resume PDF
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-white border border-[#E5E5E0] rounded-xl overflow-hidden flex flex-col h-full">
              <button
                type="button"
                onClick={handleOpenPreview}
                className="relative flex-1 min-h-[260px] sm:min-h-[320px] bg-[#F3F3F0] overflow-hidden text-left group cursor-pointer focus-visible:outline-offset-[-2px]"
                aria-label={`Inspect ${current.title} case study`}
              >
                <ScreenshotFrame
                  src={current.src}
                  alt={current.alt}
                  title={current.title}
                  className={`transition-transform duration-300 group-hover:scale-[1.015] ${
                    current.id === 'prehire' ? 'object-contain bg-[#F0F7FF]' : 'object-cover object-top bg-[#09090B]'
                  }`}
                />
              </button>

              <div className="px-5 py-3.5 border-t border-[#E5E5E0] bg-white flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111110] truncate">{current.title}</p>
                  <p className="text-xs text-[#57534E] truncate">{current.meta}</p>
                </div>

                <div
                  role="tablist"
                  aria-label="Featured project preview switcher"
                  className="flex items-center gap-1 p-1 bg-[#F3F3F0] rounded-lg shrink-0"
                >
                  {HERO_PREVIEWS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={activeIndex === idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeIndex === idx
                          ? 'bg-white text-[#111110] shadow-xs'
                          : 'text-[#57534E] hover:text-[#111110]'
                      }`}
                    >
                      {item.tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip */}
        <div className="mt-12 md:mt-14 pt-8 border-t border-[#E5E5E0] grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <p className="font-mono text-2xl md:text-3xl font-medium tracking-tight text-[#111110] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#111110]">{metric.label}</p>
              <p className="text-xs text-[#57534E] mt-0.5">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
