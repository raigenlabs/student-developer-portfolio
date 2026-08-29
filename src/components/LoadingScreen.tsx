import { motion, useReducedMotion } from 'motion/react';

interface LoadingScreenProps {
  onAnimationComplete?: () => void;
}

export function LoadingScreen({ onAnimationComplete }: LoadingScreenProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onAnimationComplete={onAnimationComplete}
      className="fixed inset-0 z-50 grid place-items-center bg-[#F7F6F2] dark:bg-[#0a0a0a] transition-colors"
      aria-live="polite"
      aria-label="Loading"
      role="status"
    >
      {/* Minimal single bouncing ball (4x size: 32px) */}
      <div
        className={`w-8 h-8 rounded-full bg-[#111111] dark:bg-white ${
          shouldReduceMotion ? '' : 'animate-chatgpt-bounce'
        }`}
      />
    </motion.div>
  );
}
