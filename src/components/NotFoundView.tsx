import { ArrowLeft, AlertCircle } from 'lucide-react';

interface NotFoundViewProps {
  onBackHome: () => void;
}

export function NotFoundView({ onBackHome }: NotFoundViewProps) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-4 p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0e1014]">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 font-mono text-[10px] uppercase tracking-wider">
          ERROR / ROUTE_NOT_FOUND
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold font-mono tracking-tighter text-neutral-950 dark:text-white">
          404
        </h1>

        <h2 className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
          Looks like this page doesn't exist.
        </h2>

        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Maybe the link was moved, deleted, or never existed.
        </p>

        <div className="pt-3">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xs cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back home →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
