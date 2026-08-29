import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';

export type ThemeToggleTrigger =
  | React.MouseEvent
  | MouseEvent
  | { clientX: number; clientY: number }
  | HTMLElement
  | null
  | undefined;

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: (trigger?: ThemeToggleTrigger) => void;
  setTheme: (theme: Theme, trigger?: ThemeToggleTrigger) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('portfolio_theme');
        if (saved === 'dark') return 'dark';
        if (saved === 'light') return 'light';
        // Fallback to system preference if no saved preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
          return 'dark';
        }
      } catch (e) {
        // fallback
      }
    }
    return 'light';
  });

  // Rapid click protection guard
  const isTransitioningRef = useRef(false);

  // Sync class on root document and persist to storage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch (e) {}
  }, [theme]);

  // Extract origin coordinates from trigger
  const getOrigin = (trigger?: ThemeToggleTrigger): { x: number; y: number } => {
    if (typeof window === 'undefined') return { x: 0, y: 0 };

    if (trigger) {
      if (trigger instanceof HTMLElement) {
        const rect = trigger.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      }

      if ('currentTarget' in trigger && trigger.currentTarget instanceof HTMLElement) {
        const rect = trigger.currentTarget.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      }

      if ('clientX' in trigger && typeof trigger.clientX === 'number' && typeof trigger.clientY === 'number') {
        return { x: trigger.clientX, y: trigger.clientY };
      }
    }

    // Default fallback: top-right area where header toggle sits
    return { x: window.innerWidth - 48, y: 32 };
  };

  const applyThemeTransition = (targetTheme: Theme, trigger?: ThemeToggleTrigger) => {
    if (targetTheme === theme) return;

    // Rapid click prevention
    if (isTransitioningRef.current) return;

    // Check reduced motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setThemeState(targetTheme);
      return;
    }

    const { x, y } = getOrigin(trigger);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const doc = document as any;

    // Approach 1: Modern View Transitions API with circular clip-path reveal
    if (typeof doc.startViewTransition === 'function') {
      isTransitioningRef.current = true;
      try {
        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            setThemeState(targetTheme);
          });
        });

        transition.ready
          .then(() => {
            const anim = document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 550,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
            return anim.finished;
          })
          .catch(() => {
            // Ignore animation abort
          })
          .finally(() => {
            isTransitioningRef.current = false;
          });
      } catch (err) {
        setThemeState(targetTheme);
        isTransitioningRef.current = false;
      }
      return;
    }

    // Approach 2: Robust Fallback with temporary circular reveal layer
    try {
      isTransitioningRef.current = true;
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.inset = '0';
      overlay.style.zIndex = '99999';
      overlay.style.pointerEvents = 'none';
      overlay.style.backgroundColor = targetTheme === 'dark' ? '#0a0a0a' : '#F7F6F2';
      overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
      document.body.appendChild(overlay);

      const anim = overlay.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` },
        ],
        {
          duration: 550,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );

      const cleanup = () => {
        setThemeState(targetTheme);
        overlay.remove();
        isTransitioningRef.current = false;
      };

      anim.onfinish = cleanup;
      anim.oncancel = cleanup;
    } catch (e) {
      setThemeState(targetTheme);
      isTransitioningRef.current = false;
    }
  };

  const toggleTheme = (trigger?: ThemeToggleTrigger) => {
    const targetTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    applyThemeTransition(targetTheme, trigger);
  };

  const setTheme = (newTheme: Theme, trigger?: ThemeToggleTrigger) => {
    applyThemeTransition(newTheme, trigger);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
