import { Article } from '../types';
import { articles } from '../data/portfolioData';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

interface WritingSectionProps {
  onSelectArticle: (article: Article) => void;
  onOpenAllArticles?: () => void;
}

export function WritingSection({ onSelectArticle, onOpenAllArticles }: WritingSectionProps) {
  return (
    <section id="writing" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          WRITING
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          08 / WRITING
        </span>
      </div>

      {/* 3-Column Article Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {articles.map((art) => (
          <div
            key={art.id}
            onClick={() => onSelectArticle(art)}
            className="group rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-white dark:bg-[#0e1014] p-4 flex flex-col justify-between hover:border-[#D8D6D0] dark:hover:border-[#2f333e] shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none transition-all cursor-pointer"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[10px] font-semibold tracking-wider uppercase text-[#858585] dark:text-[#6B7280] font-mono">
                  {art.category}
                </span>
                <ArrowUpRight
                  size={14}
                  className="text-[#858585] group-hover:text-[#111111] dark:group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>

              <h3 className="font-display text-xs sm:text-[13px] font-semibold text-[#111111] dark:text-white leading-snug mb-2 group-hover:text-[#333333] dark:group-hover:text-neutral-300 transition-colors line-clamp-2">
                {art.title}
              </h3>

              <p className="text-[11px] text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed line-clamp-3 mb-4">
                {art.excerpt}
              </p>
            </div>

            <div className="pt-2.5 border-t border-[#E6E4DE] dark:border-[#1e2026] flex items-center justify-between text-[10px] font-mono text-[#858585] dark:text-[#6B7280]">
              <span>{art.date}</span>
              <span>{art.readTime} min read</span>
            </div>
          </div>
        ))}
      </div>

      {/* "View all articles →" button */}
      <div className="mt-5">
        <button
          onClick={onOpenAllArticles}
          className="inline-flex items-center gap-1.5 text-xs text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white font-medium transition-colors cursor-pointer group"
        >
          <span>View all articles</span>
          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
