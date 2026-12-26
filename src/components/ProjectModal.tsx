import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ArchitectureVisual, ScreenshotFrame } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
}

export function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
      if (project.screenshots && project.screenshots.length > 1) {
        if (event.key === 'ArrowRight') {
          setSlideIndex((prev) => (prev + 1) % project.screenshots!.length);
        } else if (event.key === 'ArrowLeft') {
          setSlideIndex((prev) => (prev - 1 + project.screenshots!.length) % project.screenshots!.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const shots = project.screenshots ?? [];
  const activeShot = shots[slideIndex];
  const recommendedService =
    project.category === 'ai' ? 'AI & LLM Product Integration' : 'Full-Stack Web Applications';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111110]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white border border-[#E5E5E0] rounded-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-[#E5E5E0] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#57534E]">
              <span>{project.categoryLabel}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.date}</span>
            </p>
            <h2
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111110] truncate"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E5E0] text-[#111110] hover:bg-[#F3F3F0] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Media viewer */}
          <div className="rounded-xl border border-[#E5E5E0] overflow-hidden bg-[#F3F3F0]">
            {activeShot ? (
              <>
                <div className="aspect-[16/9] w-full bg-[#F3F3F0]">
                  <ScreenshotFrame
                    src={activeShot.src}
                    alt={activeShot.alt}
                    title={project.title}
                    className="object-contain bg-[#FAFAFA]"
                  />
                </div>
                <div className="px-4 py-3 bg-white border-t border-[#E5E5E0] flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#111110]">{activeShot.label}</p>
                    <p className="text-xs text-[#57534E]">{activeShot.caption}</p>
                  </div>

                  {shots.length > 1 && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex((prev) => (prev - 1 + shots.length) % shots.length)
                        }
                        aria-label="Previous screenshot"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E5E5E0] text-[#111110] hover:bg-[#F3F3F0] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="text-xs font-mono text-[#57534E] tabular-nums">
                        {slideIndex + 1} / {shots.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSlideIndex((prev) => (prev + 1) % shots.length)}
                        aria-label="Next screenshot"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E5E5E0] text-[#111110] hover:bg-[#F3F3F0] cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : project.diagramType ? (
              <div className="min-h-[240px]">
                <ArchitectureVisual type={project.diagramType} />
              </div>
            ) : null}
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 space-y-4">
              <p className="text-[15px] leading-[1.65] text-[#111110]">{project.summary}</p>
              <ul className="space-y-2.5 text-sm leading-[1.6] text-[#57534E] list-disc pl-5">
                {project.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-[#111110] mb-1.5">Key Focus</h3>
                <p className="text-sm text-[#57534E]">{project.highlightMetric}</p>
              </div>

              <div className="pt-4 border-t border-[#E5E5E0]">
                <h3 className="text-xs font-semibold text-[#111110] mb-1.5">Technologies Used</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{project.stack.join(' · ')}</p>
              </div>

              <div className="pt-4 border-t border-[#E5E5E0]">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInquire(recommendedService);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
                >
                  Build something similar
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
