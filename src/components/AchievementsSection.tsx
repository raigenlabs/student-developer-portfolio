import { ArrowRight } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import { Achievement } from '../types';

interface AchievementsSectionProps {
  onSelectAchievement: (achievement: Achievement) => void;
}

export function AchievementsSection({ onSelectAchievement }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          ACHIEVEMENTS
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          02 / ACHIEVEMENTS
        </span>
      </div>

      <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] mb-8">
        Selected milestones, roles &amp; impact
      </p>

      {/* Vertical Timeline List of Achievements */}
      <div className="space-y-0">
        {achievements.map((item, index) => {
          const isLast = index === achievements.length - 1;

          return (
            <div key={item.id} className="relative">
              <div
                role="button"
                tabIndex={0}
                onClick={() => onSelectAchievement(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectAchievement(item);
                  }
                }}
                className="group flex items-stretch gap-4 sm:gap-6 text-left w-full cursor-pointer rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white transition-colors"
                aria-label={`View details for ${item.title}`}
              >
                {/* Left Column: Number Circle, Vertical Line, and Green Dot */}
                <div className="relative flex flex-col items-center shrink-0 w-7 sm:w-8">
                  {/* Number Circle Marker */}
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#D8D6D0] dark:border-[#2a2d36] bg-[#F7F6F2] dark:bg-[#0a0a0a] flex items-center justify-center text-[11px] sm:text-xs font-mono text-[#77746F] dark:text-[#8F8D89] font-medium shrink-0 z-10 select-none group-hover:border-[#111111] dark:group-hover:border-white transition-colors">
                    {item.number}
                  </div>

                  {/* Vertical Line with Middle Green Dot */}
                  <div className="relative flex-1 w-[1px] bg-[#E6E4DE] dark:bg-[#1e2026] my-2 min-h-[50px] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-[#22c55e] shrink-0" />
                  </div>
                </div>

                {/* Right Column: Date, Title, Organization & Details */}
                <div className="flex-1 pb-8 sm:pb-10 pt-0.5">
                  {/* Header Row: Date Metadata */}
                  <div className="flex items-center justify-end mb-1">
                    <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#858585] dark:text-[#8F8D89]">
                      {item.duration}
                    </span>
                  </div>

                  {/* Achievement Title */}
                  <h3 className="font-display text-lg sm:text-[22px] md:text-[24px] font-semibold text-[#111111] dark:text-[#F3F4F6] leading-[1.25] tracking-tight group-hover:text-[#16803C] dark:group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>

                  {/* Organization */}
                  <p className="text-xs sm:text-sm font-medium text-[#16803C] dark:text-emerald-400 mt-1.5">
                    {item.organization}
                  </p>

                  {/* Institution & Team ID (if present) */}
                  {item.institution && (
                    <div className="mt-1 text-xs text-[#858585] dark:text-[#8F8D89] space-y-0.5">
                      <p>{item.institution}</p>
                      {item.teamId && <p className="font-mono text-[11px]">{item.teamId}</p>}
                    </div>
                  )}

                  {/* Short Description (if present) */}
                  {item.shortDescription && (
                    <p className="text-xs sm:text-[13px] text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed mt-2.5">
                      {item.shortDescription}
                    </p>
                  )}
                </div>
              </div>

              {/* Horizontal Separator between achievements */}
              {!isLast && (
                <div className="w-full h-[1px] bg-[#E6E4DE] dark:bg-[#1e2026] mb-8" />
              )}
            </div>
          );
        })}
      </div>

      {/* "View All Achievements →" CTA */}
      <div className="mt-7">
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-xs text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white font-medium transition-colors group"
        >
          <span>View All Achievements</span>
          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </section>
  );
}

