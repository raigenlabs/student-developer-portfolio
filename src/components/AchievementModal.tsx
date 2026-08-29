import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { Achievement } from '../types';
import { ModalShell } from './modal/ModalShell';

interface AchievementModalProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export function AchievementModal({ achievement, onClose }: AchievementModalProps) {
  const shouldReduceMotion = useReducedMotion();

  const renderContent = (content: string) => {
    return content.split('\n\n').map((block, idx) => {
      // Sub-headings (e.g. ### or ##)
      if (block.startsWith('### ') || block.startsWith('## ')) {
        const headingText = block.replace(/^#{2,3}\s+/, '');
        return (
          <h2
            key={idx}
            className="text-base sm:text-lg font-bold text-[#111111] dark:text-[#F3F4F6] pt-3 tracking-tight"
          >
            {headingText}
          </h2>
        );
      }

      // Standalone URLs (e.g. https://...)
      if (block.trim().startsWith('http://') || block.trim().startsWith('https://')) {
        const url = block.trim();
        return (
          <div key={idx} className="pt-1 pb-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F1F0EC] dark:bg-[#181b22] border border-[#E6E4DE] dark:border-[#2a2d36] text-[#111111] dark:text-[#F3F4F6] hover:bg-[#E6E4DE] dark:hover:bg-[#222731] transition-colors"
            >
              <span>{url}</span>
              <ExternalLink size={12} className="text-[#77746F] dark:text-[#8F8D89]" />
            </a>
          </div>
        );
      }

      // Bullet lists (- item)
      if (block.startsWith('- ')) {
        const items = block.split('\n- ');
        return (
          <ul
            key={idx}
            className="space-y-2 text-[#5F5F5F] dark:text-[#9CA3AF] pl-1"
          >
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-[#111111] dark:text-[#F3F4F6] font-mono select-none">›</span>
                <span className="leading-relaxed">{item.replace(/^- /, '')}</span>
              </li>
            ))}
          </ul>
        );
      }

      // Standard paragraphs
      return (
        <p key={idx} className="text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed">
          {block}
        </p>
      );
    });
  };

  return (
    <ModalShell
      isOpen={Boolean(achievement)}
      onClose={onClose}
      categoryLabel={achievement ? `ACHIEVEMENT / ${achievement.number}` : 'ACHIEVEMENT'}
      titleId="achievement-modal-title"
      maxWidthClass="max-w-[820px]"
    >
      {achievement && (
        <div className="px-6 sm:px-10 md:px-12 pt-4 sm:pt-6 pb-8 sm:pb-10 max-w-[700px] mx-auto space-y-7">
          {/* Staged Section 1: Identity & Metadata */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="space-y-3"
          >
            {/* Metadata strip */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase text-[#77746F] dark:text-[#8F8D89] tracking-wider">
              <span>{achievement.number} / ACHIEVEMENT</span>
              <span>·</span>
              <span className="font-semibold text-[#111111] dark:text-[#F3F4F6]">
                {achievement.duration}
              </span>
            </div>

            {/* Dominant Headline */}
            <h1
              id="achievement-modal-title"
              className="font-display text-2xl sm:text-3xl md:text-[32px] font-bold tracking-tight text-[#111111] dark:text-[#F3F4F6] leading-[1.2]"
            >
              {achievement.title}
            </h1>

            {/* Organization and Institution Metadata */}
            <div className="space-y-1 pt-0.5">
              <p className="text-xs sm:text-sm font-medium text-[#16803C] dark:text-emerald-400">
                {achievement.organization}
              </p>
              {achievement.institution && (
                <p className="text-xs text-[#858585] dark:text-[#8F8D89]">
                  {achievement.institution}
                  {achievement.teamId && ` · ${achievement.teamId}`}
                </p>
              )}
            </div>
          </motion.div>

          {/* Subtle Divider */}
          <div className="w-full h-[1px] bg-[#E6E4DE] dark:bg-[#1e2026]" />

          {/* Staged Section 2: Clean Editorial Body */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="text-[14px] sm:text-[15px] leading-[1.7] text-[#5F5F5F] dark:text-[#9CA3AF] space-y-5 font-normal"
          >
            {renderContent(achievement.expandedContent)}
          </motion.div>

          {/* Staged Section 3: Sign-off */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="pt-6 border-t border-[#E6E4DE] dark:border-[#1e2026] text-xs text-[#77746F] dark:text-[#8F8D89]"
          >
            <span>Raghvendra Sahu · Milestone Documentation</span>
          </motion.div>
        </div>
      )}
    </ModalShell>
  );
}
