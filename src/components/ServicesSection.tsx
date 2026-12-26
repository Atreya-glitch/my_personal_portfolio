import { ArrowRight, Check } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/portfolio';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 md:py-24 border-b border-[#E5E5E0] bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1D4ED8] mb-2">Freelance Services</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.025em] text-[#111110] text-balance">
            Clear deliverables for startups &amp; growing teams.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#57534E]">
            Available for fixed-scope MVPs, feature sprints, AI integrations, and full-stack web
            builds. Straightforward communication and clean, maintainable code.
          </p>
        </div>

        {/* 2x2 hairline grid — single elevation, natural editorial numbering */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E5E5E0] rounded-xl overflow-hidden">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="p-7 md:p-8 border-r border-b border-[#E5E5E0] flex flex-col justify-between bg-white"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <span className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums">
                    {service.index}
                  </span>
                  <span className="text-xs text-[#57534E]">{service.turnaround}</span>
                </div>

                <h3 className="font-display text-xl font-semibold tracking-tight text-[#111110]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-[1.6] text-[#57534E]">{service.summary}</p>

                <ul className="mt-5 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#111110]">
                      <Check
                        className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E5E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#57534E]">{service.stackLine}</p>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  Inquire
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 3-step working process */}
        <div className="mt-14 pt-10 border-t border-[#E5E5E0]">
          <p className="text-sm font-semibold text-[#111110] mb-6">How a project runs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step}>
                <p className="font-mono text-xs font-medium text-[#57534E] tabular-nums mb-1.5">
                  Step {item.step}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#111110]">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#57534E]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
