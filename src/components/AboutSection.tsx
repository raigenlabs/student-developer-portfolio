import { PixelAvatar } from './PixelAvatar';
import { educationInfo } from '../data/portfolioData';
import {
  GraduationCap,
  Rocket,
  Code2,
  BookOpen,
  CheckCircle2,
  Heart,
} from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          ABOUT
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          02 / ABOUT
        </span>
      </div>

      {/* 2-Column Layout matching design system */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Column: Pixel Avatar Card */}
        <div className="md:col-span-4 flex justify-start">
          <div className="w-full max-w-[200px] p-2 bg-white dark:bg-[#0e1014] rounded-2xl border border-[#E6E4DE] dark:border-[#1e2026] shadow-[0_1px_2px_rgba(0,0,0,0.02)] dark:shadow-none flex items-center justify-center">
            <PixelAvatar size={180} bordered={false} className="w-full aspect-square" />
          </div>
        </div>

        {/* Right Column: Bio & Key Meta Grid */}
        <div className="md:col-span-8 space-y-5">
          <div>
            <h3 className="font-display font-semibold text-lg sm:text-xl tracking-tight text-[#111111] dark:text-white leading-tight mb-2.5">
              Building things,<br />
              learning constantly.
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#5F5F5F] dark:text-[#9CA3AF]">
              I'm a Mathematics &amp; Computing student at MITS-DU who enjoys turning ideas into working products. My work sits around frontend development, full-stack applications, developer tools, and AI-powered experiences. I like building from scratch, experimenting with new technologies, and learning by shipping real projects rather than only studying theory.
            </p>
          </div>

          {/* 2-Column Key Information Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* Education */}
            <div className="flex items-start gap-2.5">
              <GraduationCap size={15} className="text-[#858585] dark:text-[#6B7280] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase">
                  EDUCATION
                </span>
                <span className="text-xs text-[#111111] dark:text-[#f3f4f6] font-medium">
                  {educationInfo.degree} ({educationInfo.startDate} – {educationInfo.endDate})
                </span>
                <span className="block text-[11px] text-[#858585] dark:text-[#6B7280]">
                  {educationInfo.field} · {educationInfo.institution}
                </span>
              </div>
            </div>

            {/* Currently Building */}
            <div className="flex items-start gap-2.5">
              <Rocket size={15} className="text-[#858585] dark:text-[#6B7280] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase">
                  CURRENTLY BUILDING
                </span>
                <span className="text-xs text-[#111111] dark:text-[#f3f4f6] font-medium">
                  ShipLoop
                </span>
                <span className="block text-[11px] text-[#858585] dark:text-[#6B7280]">
                  Developer shipping workflow tool
                </span>
              </div>
            </div>

            {/* Focus */}
            <div className="flex items-start gap-2.5">
              <Code2 size={15} className="text-[#858585] dark:text-[#6B7280] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase">
                  FOCUS
                </span>
                <span className="text-xs text-[#111111] dark:text-[#f3f4f6] font-medium">
                  Web · AI · Developer Tools
                </span>
              </div>
            </div>

            {/* Learning */}
            <div className="flex items-start gap-2.5">
              <BookOpen size={15} className="text-[#858585] dark:text-[#6B7280] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase">
                  LEARNING
                </span>
                <span className="text-xs text-[#111111] dark:text-[#f3f4f6] font-medium">
                  System Design, AI, DevOps
                </span>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={15} className="text-[#16803C] dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase">
                  STATUS
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#111111] dark:text-[#f3f4f6] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-emerald-400"></span>
                  Open to internships
                </span>
              </div>
            </div>

            {/* Interests */}
            <div className="flex items-start gap-2.5">
              <Heart size={15} className="text-[#858585] dark:text-[#6B7280] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase">
                  INTERESTS
                </span>
                <span className="text-xs text-[#111111] dark:text-[#f3f4f6] font-medium">
                  Open Source, Design, Music
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
