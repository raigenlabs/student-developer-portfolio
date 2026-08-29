import { motion } from 'motion/react';
import { quotes } from '../data/portfolioData';

export function QuoteSection() {
  // Use primary featured quote
  const activeQuote = quotes[0] || {
    quote: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
  };

  return (
    <section
      id="quote"
      className="relative w-full py-16 sm:py-20 md:py-24 border-t border-[#E6E4DE] dark:border-[#1e2026] overflow-hidden"
    >
      <div className="relative max-w-[620px] mx-auto px-4 sm:px-6 text-center">
        {/* Large Decorative Opening Quotation Mark */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          aria-hidden="true"
          className="select-none font-editorial text-[48px] sm:text-[60px] md:text-[68px] leading-none text-[#B8B5AE] dark:text-[#3E424D] mb-4 sm:mb-5 opacity-75 inline-block"
        >
          “
        </motion.div>

        {/* Centered Editorial Quote Text */}
        <motion.blockquote
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-xl sm:text-2xl md:text-[26px] text-[#161616] dark:text-[#F2F0EC] font-editorial italic font-normal leading-[1.45] tracking-normal mb-7 sm:mb-8"
        >
          {activeQuote.quote}
        </motion.blockquote>

        {/* Centered Author Attribution with Thin Flanking Lines */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="flex items-center justify-center gap-3 sm:gap-4"
        >
          <span className="w-6 sm:w-10 h-[1px] bg-[#D8D6D0] dark:bg-[#2a2d36]" aria-hidden="true" />
          <cite className="not-italic font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] font-medium">
            {activeQuote.author}
          </cite>
          <span className="w-6 sm:w-10 h-[1px] bg-[#D8D6D0] dark:bg-[#2a2d36]" aria-hidden="true" />
        </motion.div>

        {/* 4-Point Star / Sparkle Decorative Element from Reference 1 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          aria-hidden="true"
          className="absolute -right-1 sm:right-4 md:right-0 bottom-2 sm:bottom-4 pointer-events-none text-[#B8B5AE] dark:text-[#3E424D] select-none"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-4 h-4 sm:w-5 sm:h-5 opacity-70 dark:opacity-60 transition-transform duration-700 hover:rotate-45"
          >
            {/* Elegant 4-pointed concave diamond star */}
            <path d="M12 0 C12 6.627 17.373 12 24 12 C17.373 12 12 17.373 12 24 C12 17.373 6.627 12 0 12 C6.627 12 12 6.627 12 0 Z" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
