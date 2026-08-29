import { motion } from 'motion/react';
import { useLeetCodeData } from '../hooks/useLeetCodeData';
import { initialLeetCodeData } from '../data/portfolioData';
import { RefreshCw, ArrowUpRight, ExternalLink } from 'lucide-react';

export function LeetCodeSection() {
  const {
    data: liveData,
    loading,
    isSyncing,
    isLive,
    error,
    syncStats,
  } = useLeetCodeData('raghvendrasahu');

  // Baseline fallback calculations
  const totalSolved = liveData?.totalSolved ?? initialLeetCodeData.totalSolved;
  const totalQuestions = liveData?.totalQuestions ?? initialLeetCodeData.totalQuestions;

  const easySolved = liveData?.easy.solved ?? initialLeetCodeData.easySolved;
  const easyPercent = liveData?.easy.percentage ?? ((easySolved / totalSolved) * 100).toFixed(1);
  const easyRatio = liveData?.easy.ratio ?? (easySolved / totalSolved) * 100;

  const mediumSolved = liveData?.medium.solved ?? initialLeetCodeData.mediumSolved;
  const mediumPercent = liveData?.medium.percentage ?? ((mediumSolved / totalSolved) * 100).toFixed(1);
  const mediumRatio = liveData?.medium.ratio ?? (mediumSolved / totalSolved) * 100;

  const hardSolved = liveData?.hard.solved ?? initialLeetCodeData.hardSolved;
  const hardPercent = liveData?.hard.percentage ?? ((hardSolved / totalSolved) * 100).toFixed(1);
  const hardRatio = liveData?.hard.ratio ?? (hardSolved / totalSolved) * 100;

  const acceptanceRate = liveData?.acceptanceRate ?? initialLeetCodeData.acceptanceRate;
  const contestRating = liveData?.contestRating ?? initialLeetCodeData.contestRating ?? 'Unrated';
  const globalRank = liveData?.globalRank ? liveData.globalRank.replace(/^#/, '') : initialLeetCodeData.globalRank.replace(/^#/, '');

  const username = liveData?.username || 'raghvendrasahu';
  const statusNotice = liveData?.statusNotice || (error ? 'Live sync unavailable · Showing verified snapshot' : null);

  const isBusy = loading || isSyncing;

  return (
    <section id="leetcode" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          DATA STRUCTURES &amp; ALGORITHMS
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          06 / LEETCODE
        </span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display font-semibold text-lg sm:text-xl tracking-tight text-[#111111] dark:text-white leading-tight">
            Solving problems,<br />
            one submission at a time.
          </h3>
          <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] mt-1">
            I regularly practice data structures, algorithms, and dynamic programming through competitive problem solving.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => syncStats()}
            disabled={isBusy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8D6D0] dark:border-[#2a2d36] bg-white dark:bg-[#14171d] text-[#111111] dark:text-[#f3f4f6] text-xs font-medium hover:bg-[#F1F0EC] dark:hover:bg-[#1f232b] transition-colors shadow-xs disabled:opacity-50 cursor-pointer"
            title="Sync latest live statistics"
          >
            <RefreshCw size={13} className={isBusy ? 'animate-spin' : ''} />
            <span>{isBusy ? 'Syncing...' : 'Sync Stats'}</span>
          </button>

          <a
            href={`https://leetcode.com/u/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-xs font-medium hover:bg-[#222222] dark:hover:bg-neutral-200 transition-colors shadow-xs"
          >
            <span>View LeetCode</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* Error/Notice Notification if sync used fallback or had warning */}
      {statusNotice && (
        <div className="mb-4 px-3.5 py-2 rounded-lg text-xs font-mono bg-[#F1F0EC]/80 dark:bg-[#181b22]/80 border border-[#E6E4DE] dark:border-[#2a2d36] text-[#77746F] dark:text-[#8F8D89] flex items-center justify-between">
          <span>{statusNotice}</span>
        </div>
      )}

      {/* Unified LeetCode Statistics Surface */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-[#E6E4DE] dark:border-[#1e2026] bg-[#FAFAF7] dark:bg-[#121418] shadow-[0_1px_4px_rgba(0,0,0,0.03)] dark:shadow-none overflow-hidden transition-colors"
      >
        {/* Profile Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#E6E4DE] dark:border-[#1e2026] bg-white/70 dark:bg-[#15171d]/60 backdrop-blur-xs">
          <a
            href={`https://leetcode.com/u/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#161616] dark:hover:text-[#F2F0EC] transition-colors group"
          >
            <span>leetcode.com/u/</span>
            <span className="font-semibold text-[#161616] dark:text-[#F2F0EC]">{username}</span>
            <ArrowUpRight
              size={12}
              className="text-[#9A9790] dark:text-[#686763] group-hover:text-[#161616] dark:group-hover:text-[#F2F0EC] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#77746F] dark:text-[#8F8D89]">
              {isLive ? 'PROFILE DATA · LIVE SYNCED' : 'PROFILE DATA · VERIFIED'}
            </span>
          </div>
        </div>

        {/* Primary Statistics Core Grid: Anchor Number (Left) + Difficulty Breakdown (Right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 px-5 sm:px-7 py-6 sm:py-8 items-center">
          {/* Left: Questions Solved Anchor */}
          <div className="md:col-span-5 flex flex-col justify-center space-y-1">
            <div className="font-mono font-bold text-[#161616] dark:text-[#F2F0EC] text-[clamp(3.5rem,7.5vw,5.25rem)] leading-[0.9] tracking-tight select-none">
              {totalSolved}
            </div>
            <div className="font-mono text-xs sm:text-[13px] tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] font-medium pt-1">
              QUESTIONS SOLVED
            </div>
            <div className="font-mono text-[11px] text-[#9A9790] dark:text-[#686763] pt-0.5">
              Out of {totalQuestions.toLocaleString()} problems on platform
            </div>
          </div>

          {/* Vertical Divider on desktop */}
          <div className="hidden md:block md:col-span-1 h-full w-[1px] bg-[#E6E4DE] dark:bg-[#1e2026] mx-auto" />

          {/* Right: Tabular Difficulty Breakdown & Stacked Distribution Bar */}
          <div className="md:col-span-6 flex flex-col justify-center space-y-5">
            {/* Tabular Difficulty Rows */}
            <div className="space-y-2.5 font-mono text-xs sm:text-sm">
              {/* Easy Row */}
              <div className="flex items-center justify-between py-1 border-b border-[#E6E4DE]/60 dark:border-[#1e2026]/60">
                <span className="font-semibold text-[#161616] dark:text-[#F2F0EC] tracking-wider">
                  EASY
                </span>
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-bold text-[#161616] dark:text-[#F2F0EC]">
                    {easySolved}
                  </span>
                  <span className="w-12 sm:w-14 text-right text-[#77746F] dark:text-[#8F8D89]">
                    {easyPercent}%
                  </span>
                </div>
              </div>

              {/* Medium Row */}
              <div className="flex items-center justify-between py-1 border-b border-[#E6E4DE]/60 dark:border-[#1e2026]/60">
                <span className="font-semibold text-[#161616] dark:text-[#F2F0EC] tracking-wider">
                  MEDIUM
                </span>
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-bold text-[#161616] dark:text-[#F2F0EC]">
                    {mediumSolved}
                  </span>
                  <span className="w-12 sm:w-14 text-right text-[#77746F] dark:text-[#8F8D89]">
                    {mediumPercent}%
                  </span>
                </div>
              </div>

              {/* Hard Row */}
              <div className="flex items-center justify-between py-1 border-b border-[#E6E4DE]/60 dark:border-[#1e2026]/60">
                <span className="font-semibold text-[#161616] dark:text-[#F2F0EC] tracking-wider">
                  HARD
                </span>
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="font-bold text-[#161616] dark:text-[#F2F0EC]">
                    {hardSolved}
                  </span>
                  <span className="w-12 sm:w-14 text-right text-[#77746F] dark:text-[#8F8D89]">
                    {hardPercent}%
                  </span>
                </div>
              </div>
            </div>

            {/* Restrained Stacked Monochrome Distribution Bar */}
            <div className="space-y-2 pt-1">
              <div
                className="w-full h-2 rounded-full overflow-hidden flex bg-[#E6E4DE] dark:bg-[#252830]"
                role="progressbar"
                aria-label="LeetCode difficulty distribution bar"
                aria-valuenow={totalSolved}
                aria-valuemin={0}
                aria-valuemax={totalQuestions}
              >
                {/* Easy segment - Dominant ink tone */}
                <div
                  style={{ width: `${easyRatio}%` }}
                  className="h-full bg-[#161616] dark:bg-[#F2F0EC] transition-all duration-500"
                  title={`Easy: ${easySolved} (${easyPercent}%)`}
                />
                {/* Medium segment - Mid-tone neutral */}
                <div
                  style={{ width: `${mediumRatio}%` }}
                  className="h-full bg-[#77746F] dark:bg-[#8F8D89] transition-all duration-500"
                  title={`Medium: ${mediumSolved} (${mediumPercent}%)`}
                />
                {/* Hard segment - Muted stone/charcoal */}
                <div
                  style={{ width: `${hardRatio}%` }}
                  className="h-full bg-[#B8B5AE] dark:bg-[#4A4A48] transition-all duration-500"
                  title={`Hard: ${hardSolved} (${hardPercent}%)`}
                />
              </div>

              {/* Distribution Legend */}
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#9A9790] dark:text-[#686763] pt-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-[#161616] dark:bg-[#F2F0EC]" />
                  <span>Easy {easyPercent}%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-[#77746F] dark:bg-[#8F8D89]" />
                  <span>Medium {mediumPercent}%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-[#B8B5AE] dark:bg-[#4A4A48]" />
                  <span>Hard {hardPercent}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Row: Acceptance Rate, Contest Rating, Global Rank */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E4DE] dark:divide-[#1e2026] border-t border-[#E6E4DE] dark:border-[#1e2026] bg-white/50 dark:bg-[#15171d]/40">
          {/* Metric 1: Acceptance Rate */}
          <div className="px-5 sm:px-7 py-4">
            <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#77746F] dark:text-[#8F8D89] mb-1">
              ACCEPTANCE RATE
            </span>
            <div className="font-mono text-xl sm:text-2xl font-bold text-[#161616] dark:text-[#F2F0EC]">
              {acceptanceRate}
            </div>
            <span className="font-mono text-[10px] text-[#9A9790] dark:text-[#686763] mt-0.5 block">
              High accuracy across rounds
            </span>
          </div>

          {/* Metric 2: Contest Rating */}
          <div className="px-5 sm:px-7 py-4">
            <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#77746F] dark:text-[#8F8D89] mb-1">
              CONTEST RATING
            </span>
            <div className="font-mono text-xl sm:text-2xl font-bold text-[#161616] dark:text-[#F2F0EC]">
              {contestRating}
            </div>
            <span className="font-mono text-[10px] text-[#9A9790] dark:text-[#686763] mt-0.5 block">
              Competitive problem solver
            </span>
          </div>

          {/* Metric 3: Global Rank */}
          <div className="px-5 sm:px-7 py-4">
            <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#77746F] dark:text-[#8F8D89] mb-1">
              GLOBAL RANK
            </span>
            <div className="font-mono text-xl sm:text-2xl font-bold text-[#161616] dark:text-[#F2F0EC]">
              #{globalRank}
            </div>
            <span className="font-mono text-[10px] text-[#9A9790] dark:text-[#686763] mt-0.5 block">
              Top global percentile
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
