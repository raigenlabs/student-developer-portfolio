import { useState, useEffect } from 'react';
import { Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { FullScreenNavigation } from './FullScreenNavigation';

interface NavigationProps {
  onOpenResume: () => void;
  onOpenAllProjects?: () => void;
  activeSection?: string;
}

export function Navigation({ onOpenResume }: NavigationProps) {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [currentSection, setCurrentSection] = useState<string>('hero');

  // Track active section via scroll for FullScreenNavigation indicator
  useEffect(() => {
    const sections = ['hero', 'about', 'work', 'experience', 'achievements', 'education', 'leetcode', 'writing', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setCurrentSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="no-print sticky top-0 z-40 w-full backdrop-blur-md bg-[#F7F6F2]/90 dark:bg-[#0a0a0a]/90 transition-colors border-b border-[#E6E4DE] dark:border-[#1e2026]">
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 md:px-0 py-3 flex items-center justify-end gap-3 sm:gap-4">
          {/* Resume Control: Clean typography with subtle UI arrow */}
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white transition-colors cursor-pointer py-1 group"
            aria-label="Open resume"
          >
            <span>Resume</span>
            <ArrowUpRight
              size={14}
              className="stroke-[2] text-[#858585] dark:text-[#6B7280] group-hover:text-[#111111] dark:group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 flex items-center justify-center rounded-md text-[#5F5F5F] hover:text-[#111111] dark:text-[#9CA3AF] dark:hover:text-white hover:bg-[#F1F0EC] dark:hover:bg-[#181b22] transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
          >
            {isDark ? (
              <Sun size={16} className="stroke-[1.75]" />
            ) : (
              <Moon size={16} className="stroke-[1.75]" />
            )}
          </button>

          {/* Refined Animated Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-md text-[#111111] dark:text-[#F3F4F6] hover:bg-[#F1F0EC] dark:hover:bg-[#181b22] transition-colors cursor-pointer group"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            <div className={`relative w-5 h-3 flex flex-col justify-between items-end transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? 'group-hover:rotate-90' : ''}`}>
              <span
                className={`block h-[1.5px] bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? 'w-5 translate-y-[5.25px] rotate-45'
                    : 'w-5 group-hover:w-4'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? 'w-5 -translate-y-[5.25px] -rotate-45'
                    : 'w-3 group-hover:w-5'
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Navigation Overlay (Retains all navigation destinations) */}
      <FullScreenNavigation
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenResume={onOpenResume}
        activeSection={currentSection}
      />
    </>
  );
}
