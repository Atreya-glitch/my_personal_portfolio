import { FileText } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-24 border-b border-[#E5E5E0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Background &amp; Stack</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.025em] text-[#111110] text-balance">
              Experience, education &amp; technical foundation.
            </h2>
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111110] bg-white border border-[#E5E5E0] hover:bg-[#F3F3F0] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <FileText className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
            Download Full Resume
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left column: Internships + Education + Achievements */}
          <div className="lg:col-span-6 space-y-12">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#111110] pb-3 border-b border-[#E5E5E0]">
                Training &amp; Internships
              </h3>
              <div className="divide-y divide-[#E5E5E0]">
                {EXPERIENCE.map((item) => (
                  <div key={item.organization} className="py-5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h4 className="font-semibold text-[15px] text-[#111110]">
                        {item.organization}
                      </h4>
                      <span className="font-mono text-xs text-[#57534E] tabular-nums shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#1D4ED8] mt-0.5">{item.role}</p>
                    <p className="mt-2 text-sm leading-[1.6] text-[#57534E]">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#111110] pb-3 border-b border-[#E5E5E0]">
                Education
              </h3>
              <div className="pt-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h4 className="font-semibold text-[15px] text-[#111110]">
                    Heritage Institute of Technology, Kolkata
                  </h4>
                  <span className="font-mono text-xs text-[#57534E] tabular-nums shrink-0">
                    2023 – 2027
                  </span>
                </div>
                <p className="text-sm text-[#57534E] mt-1">
                  B.E. in Electronics &amp; Communication Engineering
                  <span className="mx-2 text-[#C8C6BE]" aria-hidden="true">·</span>
                  <span className="font-mono text-[#111110] tabular-nums">CGPA 8.00</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#111110] pb-3 border-b border-[#E5E5E0]">
                Problem-Solving Achievements
              </h3>
              <ul className="pt-4 space-y-2.5 text-sm leading-[1.6] text-[#57534E] list-disc pl-5">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Technical Skills + Certifications */}
          <div className="lg:col-span-6 space-y-12">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#111110] pb-3 border-b border-[#E5E5E0]">
                Technical Skills
              </h3>
              <div className="divide-y divide-[#E5E5E0]">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                  >
                    <span className="sm:col-span-4 text-sm font-medium text-[#111110]">
                      {group.category}
                    </span>
                    <p className="sm:col-span-8 text-sm leading-[1.6] text-[#57534E]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#111110] pb-3 border-b border-[#E5E5E0]">
                Certifications
              </h3>
              <div className="divide-y divide-[#E5E5E0]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <span className="text-sm font-medium text-[#111110]">{cert.title}</span>
                    <span className="text-xs text-[#57534E] shrink-0">{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
