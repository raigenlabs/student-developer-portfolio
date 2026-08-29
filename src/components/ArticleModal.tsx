import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Share2, Check, ArrowRight } from 'lucide-react';
import { Article } from '../types';
import { ModalShell } from './modal/ModalShell';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const headerActions = (
    <button
      onClick={handleShare}
      className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg text-[#5F5F5F] hover:text-[#111111] dark:text-[#9CA3AF] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
      title={copied ? 'Copied' : 'Share'}
      aria-label="Share"
    >
      {copied ? (
        <Check size={20} className="stroke-[2] text-[#16803C] dark:text-emerald-400" />
      ) : (
        <Share2 size={20} className="stroke-[1.75]" />
      )}
    </button>
  );

  return (
    <ModalShell
      isOpen={Boolean(article)}
      onClose={onClose}
      categoryLabel="ARTICLE"
      titleId="article-modal-title"
      headerActions={headerActions}
      maxWidthClass="max-w-[820px]"
    >
      {article && (
        <div className="px-6 sm:px-10 md:px-12 pt-4 sm:pt-6 pb-8 sm:pb-10 max-w-[700px] mx-auto space-y-7">
          {/* Staged Section 1: Metadata, Dominant Title, and Lead */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="space-y-3"
          >
            {/* Metadata strip */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase text-[#77746F] dark:text-[#8F8D89] tracking-wider">
              <span className="font-semibold text-[#111111] dark:text-[#F3F4F6]">
                {article.category}
              </span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime} min read</span>
            </div>

            {/* Dominant Headline */}
            <h1
              id="article-modal-title"
              className="font-display text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight text-[#111111] dark:text-[#F3F4F6] leading-[1.15]"
            >
              {article.title}
            </h1>

            {/* Italic Lead Statement */}
            <p className="font-editorial italic text-base sm:text-lg text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed pt-1 border-l-2 border-[#D8D6D0] dark:border-[#2a2d36] pl-3.5">
              {article.excerpt}
            </p>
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
            {article.content.split('\n\n').map((block, idx) => {
              if (block.startsWith('## ')) {
                return (
                  <h2
                    key={idx}
                    className="text-lg sm:text-xl font-bold text-[#111111] dark:text-[#F3F4F6] pt-3 tracking-tight"
                  >
                    {block.replace('## ', '')}
                  </h2>
                );
              }
              if (block.startsWith('### ')) {
                return (
                  <h3
                    key={idx}
                    className="text-base font-semibold text-[#111111] dark:text-[#F3F4F6] pt-2 tracking-tight"
                  >
                    {block.replace('### ', '')}
                  </h3>
                );
              }
              if (block.startsWith('- ')) {
                const items = block.split('\n- ');
                return (
                  <ul
                    key={idx}
                    className="list-disc list-inside space-y-1.5 text-[#5F5F5F] dark:text-[#9CA3AF] pl-1"
                  >
                    {items.map((item, i) => (
                      <li key={i}>{item.replace(/^- /, '')}</li>
                    ))}
                  </ul>
                );
              }
              if (block.match(/^\d+\./)) {
                const items = block.split('\n');
                return (
                  <ol
                    key={idx}
                    className="list-decimal list-inside space-y-1.5 text-[#5F5F5F] dark:text-[#9CA3AF] pl-1"
                  >
                    {items.map((item, i) => (
                      <li key={i}>{item.replace(/^\d+\.\s*/, '')}</li>
                    ))}
                  </ol>
                );
              }
              return (
                <p key={idx} className="text-[#5F5F5F] dark:text-[#9CA3AF]">
                  {block}
                </p>
              );
            })}
          </motion.div>

          {/* Staged Section 3: Author Sign-off & Actions */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="pt-6 border-t border-[#E6E4DE] dark:border-[#1e2026] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#77746F] dark:text-[#8F8D89]"
          >
            <span>Written by Raghvendra Sahu</span>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-[#111111] dark:text-[#F3F4F6] font-medium hover:underline group"
            >
              <span>Discuss this article</span>
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      )}
    </ModalShell>
  );
}
