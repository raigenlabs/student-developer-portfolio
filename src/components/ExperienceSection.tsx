import { experiences } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ExperienceSectionProps {
  onOpenAllExperience?: () => void;
}

export function ExperienceSection({ onOpenAllExperience }: ExperienceSectionProps = {}) {
  return (
    <section id="experience" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          EXPERIENCE
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          03 / EXPERIENCE
        </span>
      </div>

      {/* Vertical Timeline List */}
      <div className="relative pl-6 space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-[#E6E4DE] dark:before:bg-[#1e2026]">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative group">
            {/* Timeline Dot Marker */}
            <div className="absolute -left-[23px] top-1.5 flex items-center justify-center">
              {exp.isCurrent ? (
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#16803C] dark:bg-emerald-400 ring-4 ring-[#F7F6F2] dark:ring-[#0a0a0a]"></span>
                </span>
              ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-[#D8D6D0] dark:bg-neutral-700 ring-4 ring-[#F7F6F2] dark:ring-[#0a0a0a]"></span>
              )}
            </div>

            {/* Experience Card Content */}
            <div className="space-y-1.5">
              {/* Row: Role · Company + Date Range */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-[#111111] dark:text-white">
                  {exp.role} <span className="font-normal font-sans text-[#858585]">·</span>{' '}
                  {exp.url ? (
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#111111] dark:hover:text-white group/link transition-colors"
                      aria-label={`Visit ${exp.organization}`}
                    >
                      <span>{exp.organization}</span>
                      <ArrowUpRight
                        size={13}
                        className="stroke-[2] text-[#858585] dark:text-[#6B7280] group-hover/link:text-[#111111] dark:group-hover/link:text-white transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span>{exp.organization}</span>
                  )}
                </h3>
                <span className="text-xs font-mono text-[#858585] dark:text-[#6B7280]">
                  {exp.startDate} — {exp.endDate}
                </span>
              </div>

              {/* Sub-line: Location & Type */}
              <p className="text-xs text-[#858585] dark:text-[#6B7280]">
                {exp.location} · {exp.type}
              </p>

              {/* Description */}
              {exp.description ? (
                <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed pt-1">
                  {exp.description}
                </p>
              ) : null}

              {/* Bullet list of responsibilities / accomplishments */}
              {exp.responsibilities && exp.responsibilities.length > 0 ? (
                <ul className="space-y-1 pt-1.5">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] flex items-start gap-1.5">
                      <span className="text-[#858585] select-none">–</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {/* Small row of tech icon chips */}
              <div className="flex items-center gap-1.5 pt-3">
                {exp.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="w-5 h-5 rounded flex items-center justify-center bg-[#F1F0EC] dark:bg-[#181b22] border border-[#E6E4DE] dark:border-[#2a2d36]"
                    title={tech}
                  >
                    <TechIcon name={tech} size={13} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* "View all experience →" button */}
      <div className="mt-7">
        <button
          onClick={onOpenAllExperience}
          className="inline-flex items-center gap-1.5 text-xs text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white font-medium transition-colors cursor-pointer group"
        >
          <span>View all experience</span>
          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
