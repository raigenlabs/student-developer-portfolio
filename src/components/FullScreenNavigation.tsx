import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  number: string;
  isAction?: boolean;
}

interface FullScreenNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  activeSection?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero', number: '01' },
  { id: 'about', label: 'About', href: '#about', number: '02' },
  { id: 'work', label: 'Projects', href: '#work', number: '03' },
  { id: 'experience', label: 'Experience', href: '#experience', number: '04' },
  { id: 'achievements', label: 'Achievements', href: '#achievements', number: '05' },
  { id: 'education', label: 'Education', href: '#education', number: '06' },
  { id: 'leetcode', label: 'LeetCode', href: '#leetcode', number: '07' },
  { id: 'writing', label: 'Blog', href: '#writing', number: '08' },
  { id: 'contact', label: 'Contact', href: '#contact', number: '09' },
  { id: 'resume', label: 'Resume', href: '#resume', number: '10', isAction: true },
];

export function FullScreenNavigation({
  isOpen,
  onClose,
  onOpenResume,
  activeSection = 'hero',
}: FullScreenNavigationProps) {
  const { isDark, toggleTheme } = useTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Lock background body scroll while overlay is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      const originalDocOverflow = document.documentElement.style.overflow;
      
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      
      // Auto focus close control for accessibility
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);

      // Handle Escape key
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        document.documentElement.style.overflow = originalDocOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  // Handle navigation click with smooth close and scroll
  const handleNavClick = (item: NavItem) => {
    if (item.isAction) {
      onClose();
      setTimeout(() => {
        onOpenResume();
      }, 150);
      return;
    }

    onClose();
    
    // Smooth scroll to section after closing animation begins
    setTimeout(() => {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] w-screen h-[100dvh] flex flex-col justify-between select-none overflow-y-auto overflow-x-hidden bg-[#F5F3EE] dark:bg-[#0F0F0F] text-[#161616] dark:text-[#F2F0EC] transition-colors duration-300 font-sans px-6 sm:px-12 md:px-20 py-6 sm:py-8"
          style={{
            paddingTop: 'calc(env(safe-area-inset-top, 0px) + 1.5rem)',
            paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.5rem)',
          }}
        >
          {/* Header row inside overlay: Controls right-aligned */}
          <div className="w-full flex items-center justify-end z-10">
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={toggleTheme}
                className="w-11 h-11 flex items-center justify-center rounded-full text-[#77746F] hover:text-[#161616] dark:text-[#8F8D89] dark:hover:text-[#F2F0EC] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Toggle theme"
                title={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
              >
                {isDark ? (
                  <Sun size={18} className="stroke-[1.75]" />
                ) : (
                  <Moon size={18} className="stroke-[1.75]" />
                )}
              </button>

              {/* Refined Animated Close / X Button */}
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="w-11 h-11 flex items-center justify-center rounded-full text-[#161616] dark:text-[#F2F0EC] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                aria-label="Close navigation"
                aria-expanded="true"
              >
                <div className="relative w-5 h-5 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90">
                  <span className="absolute block w-5 h-[1.5px] bg-current transform rotate-45" />
                  <span className="absolute block w-5 h-[1.5px] bg-current transform -rotate-45" />
                </div>
              </button>
            </div>
          </div>

          {/* Central Editorial Navigation List */}
          <div className="w-full my-auto py-6 sm:py-8 flex flex-col items-start sm:items-center justify-center">
            <nav
              className="flex flex-col items-start space-y-2 sm:space-y-3 md:space-y-4 max-w-2xl w-full"
              onMouseLeave={() => setHoveredId(null)}
            >
              {NAV_ITEMS.map((item, index) => {
                const isHovered = hoveredId === item.id;
                const isAnyHovered = hoveredId !== null;
                const isCurrentActive = activeSection === item.id;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.03 + index * 0.038,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="w-full overflow-hidden"
                  >
                    <button
                      onClick={() => handleNavClick(item)}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onFocus={() => setHoveredId(item.id)}
                      onBlur={() => setHoveredId(null)}
                      className={`group w-full text-left flex items-baseline justify-between transition-all duration-300 py-1 cursor-pointer outline-none focus-visible:translate-x-2 ${
                        isAnyHovered
                          ? isHovered
                            ? 'opacity-100 text-[#161616] dark:text-[#F2F0EC] translate-x-1 sm:translate-x-2'
                            : 'opacity-35 text-[#77746F] dark:text-[#8F8D89]'
                          : isCurrentActive
                          ? 'opacity-100 text-[#161616] dark:text-[#F2F0EC]'
                          : 'opacity-85 text-[#77746F] dark:text-[#8F8D89] hover:opacity-100 hover:text-[#161616] dark:hover:text-[#F2F0EC]'
                      }`}
                    >
                      <div className="flex items-baseline gap-3 sm:gap-6">
                        {/* Index Number */}
                        <span className="font-mono text-[11px] sm:text-xs tracking-widest text-[#9A9790] dark:text-[#686763] select-none">
                          {item.number}
                        </span>

                        {/* Main Link Text */}
                        <span className="font-display text-[clamp(1.85rem,5.2vw,3.5rem)] font-medium sm:font-semibold tracking-tight leading-[0.98]">
                          {item.label}
                        </span>

                        {/* Special external arrow for Resume */}
                        {item.isAction && (
                          <ArrowUpRight
                            size={22}
                            className="inline-block stroke-[2] ml-1 text-[#77746F] dark:text-[#8F8D89] group-hover:text-[#161616] dark:group-hover:text-[#F2F0EC] transition-colors"
                          />
                        )}
                      </div>

                      {/* Desktop Hover Arrow Indicator */}
                      <div className="hidden sm:flex items-center opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-x-[-10px] group-hover:translate-x-0">
                        <ArrowRight
                          size={20}
                          className="text-[#161616] dark:text-[#F2F0EC] stroke-[2]"
                        />
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
