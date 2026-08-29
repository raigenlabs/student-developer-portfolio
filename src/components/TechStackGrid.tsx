import { useState } from 'react';
import { TechIcon } from './TechIcons';
import { techStackItems, capabilities } from '../data/portfolioData';

export function TechStackGrid() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section className="py-6 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          TECH STACK
        </h2>
        {hoveredTech && (
          <span className="text-xs font-mono text-[#5F5F5F] dark:text-[#9CA3AF] animate-fadeIn">
            {hoveredTech}
          </span>
        )}
      </div>

      {/* 44px-48px Square Badges Wrap-Grid matching screenshot */}
      <div className="flex flex-wrap gap-2.5 sm:gap-3">
        {techStackItems.map((item) => (
          <div
            key={item.name}
            onMouseEnter={() => setHoveredTech(item.name)}
            onMouseLeave={() => setHoveredTech(null)}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white dark:bg-[#111317] border border-[#E6E4DE] dark:border-[#1e2026] flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D8D6D0] dark:hover:border-[#383d4a] hover:bg-[#FAFAF7] dark:hover:bg-[#181b22] shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:shadow-none group relative cursor-pointer"
            title={item.name}
          >
            <TechIcon name={item.iconType} size={22} />
          </div>
        ))}
      </div>

      {/* Secondary capabilities pills */}
      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#E6E4DE]/60 dark:border-[#1e2026]/60">
        {capabilities.map((cap) => (
          <span
            key={cap}
            className="text-[11px] font-normal px-2 py-0.5 rounded-md bg-[#F1F0EC] dark:bg-[#14171d] text-[#5F5F5F] dark:text-[#9CA3AF] border border-[#E6E4DE] dark:border-[#1e2026]"
          >
            {cap}
          </span>
        ))}
      </div>
    </section>
  );
}
