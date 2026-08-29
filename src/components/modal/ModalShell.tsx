import { useEffect, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

export interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  categoryLabel: string;
  titleId?: string;
  headerActions?: ReactNode;
  maxWidthClass?: string;
  children: ReactNode;
}

export function ModalShell({
  isOpen,
  onClose,
  categoryLabel,
  titleId,
  headerActions,
  maxWidthClass = 'max-w-[860px]',
  children,
}: ModalShellProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Manage focus, scroll lock, and keyboard interactions
  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElementRef.current = document.activeElement as HTMLElement | null;

      // Lock body scroll safely
      const originalOverflow = document.body.style.overflow;
      const originalDocOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      // Focus close button after animation starts
      const focusTimer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 50);

      // Escape key and Focus Trap handler
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
          return;
        }

        if (e.key === 'Tab' && modalRef.current) {
          const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusableElements.length === 0) return;

          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        document.documentElement.style.overflow = originalDocOverflow;
        window.removeEventListener('keydown', handleKeyDown);
        clearTimeout(focusTimer);
        
        // Restore focus on close
        if (previouslyFocusedElementRef.current && typeof previouslyFocusedElementRef.current.focus === 'function') {
          previouslyFocusedElementRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          {/* Layer 1: Quiet Minimalist Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.25,
              ease: 'easeOut',
            }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a0a0a]/50 dark:bg-black/65 backdrop-blur-[2px] cursor-pointer"
            aria-hidden="true"
          />

          {/* Layer 2: Universal Editorial Modal Surface */}
          <motion.div
            ref={modalRef}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.985 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 6, scale: 0.99 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`relative z-10 w-full ${maxWidthClass} max-h-[calc(100dvh-24px)] sm:max-h-[calc(100vh-48px)] flex flex-col bg-[#FBFBFA] dark:bg-[#0e1014] text-[#111111] dark:text-[#F3F4F6] rounded-2xl border border-[#E6E4DE] dark:border-[#1e2026] shadow-[0_16px_50px_rgba(0,0,0,0.14)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden font-sans`}
          >
            {/* Header: Seamless & Invisible Container */}
            <div className="flex items-center justify-between px-6 sm:px-10 md:px-12 pt-5 sm:pt-6 pb-2 shrink-0 bg-transparent">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] font-medium select-none">
                  {categoryLabel}
                </span>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3">
                {headerActions}

                {/* Refined Close Button */}
                <button
                  ref={closeBtnRef}
                  onClick={onClose}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg text-[#5F5F5F] hover:text-[#111111] dark:text-[#9CA3AF] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X size={21} className="stroke-[1.75]" />
                </button>
              </div>
            </div>

            {/* Scrollable Content Region */}
            <div className="overflow-y-auto flex-1 overscroll-contain">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
