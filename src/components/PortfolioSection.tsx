import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ArchitectureVisual, ScreenshotFrame } from './ProjectVisual';

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ai', label: 'AI & GenAI' },
  { id: 'fullstack', label: 'Full-Stack Web' },
];

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [prehireShot, setPrehireShot] = useState(1);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="work" className="py-20 md:py-24 border-b border-[#E5E5E0]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section header + functional filter tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Selected Work</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.025em] text-[#111110] text-balance">
              Production web apps &amp; AI systems.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#57534E]">
              Recent full-stack and generative AI builds spanning mock interview automation, live
              hiring portals, semantic search commerce, and media pipelines.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-[#F3F3F0] rounded-lg self-start md:self-auto shrink-0"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#111110] shadow-xs'
                      : 'text-[#57534E] hover:text-[#111110]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => {
            const isPrehire = project.id === 'prehire';
            const isWideFeatured = isPrehire && filter === 'all';
            const activeShot =
              project.screenshots && project.screenshots.length > 0
                ? project.screenshots[isPrehire ? prehireShot : 0]
                : null;

            return (
              <article
                key={project.id}
                className={`bg-white border border-[#E5E5E0] rounded-xl overflow-hidden flex flex-col transition-colors hover:border-[#C8C6BE] ${
                  isWideFeatured ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                {/* Media area */}
                <div className="relative flex flex-col bg-[#F3F3F0]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className={`w-full overflow-hidden text-left group cursor-pointer focus-visible:outline-offset-[-2px] ${
                      isWideFeatured ? 'aspect-[16/9] md:aspect-[16/8.2]' : 'aspect-[16/10]'
                    } ${isPrehire ? 'bg-[#F0F7FF]' : 'bg-[#F3F3F0]'}`}
                  >
                    {activeShot ? (
                      <ScreenshotFrame
                        src={activeShot.src}
                        alt={activeShot.alt}
                        title={project.title}
                        className={`transition-transform duration-300 group-hover:scale-[1.02] ${
                          isPrehire ? 'object-contain bg-[#F0F7FF]' : 'object-cover object-top'
                        }`}
                      />
                    ) : project.diagramType ? (
                      <ArchitectureVisual type={project.diagramType} />
                    ) : null}
                  </button>

                  {isPrehire && project.screenshots && project.screenshots.length > 1 && (
                    <div className="px-4 py-2.5 bg-white border-t border-[#E5E5E0] flex items-center justify-between gap-3">
                      <span className="text-xs text-[#57534E] truncate">{activeShot?.label}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        {project.screenshots.map((shot, idx) => (
                          <button
                            key={shot.label}
                            type="button"
                            onClick={() => setPrehireShot(idx)}
                            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              prehireShot === idx
                                ? 'bg-[#111110] text-white'
                                : 'bg-[#F3F3F0] text-[#57534E] hover:text-[#111110]'
                            }`}
                          >
                            {idx === 0 ? 'Live Room' : 'Setup Form'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card content — unboxed metadata, zero pill soup */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#57534E] mb-2">
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.date}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#111110]">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Open ${project.title} case study`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E5E0] text-[#111110] hover:bg-[#1D4ED8] hover:border-[#1D4ED8] hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-[1.6] text-[#57534E] flex-1">
                    {project.summary}
                  </p>

                  <p className="mt-5 pt-4 border-t border-[#E5E5E0] text-xs text-[#57534E] leading-relaxed">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
