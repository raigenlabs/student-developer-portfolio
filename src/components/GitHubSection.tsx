import { useState } from 'react';
import { useGitHubData } from '../hooks/useGitHubData';
import { initialGitHubData } from '../data/portfolioData';
import {
  Github,
  GitCommit,
  GitPullRequest,
  FolderGit2,
  ExternalLink,
  GitMerge,
  AlertCircle,
  Tag,
} from 'lucide-react';

export function GitHubSection() {
  const { data: liveData } = useGitHubData('raigenlabs');
  const [, setHoveredCell] = useState<{ date: string; count: number } | null>(null);

  // Fallback 7x24 matrix for baseline render
  const defaultMonths = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
  
  const fallbackMatrix = [
    [0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
    [0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    [1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
    [0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0],
    [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1],
    [0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
  ];

  // Map intensity 0..4 to warm-monochrome classes
  const getCellColor = (level: number) => {
    switch (level) {
      case 0:
        return 'bg-[#E6E4DE] dark:bg-[#1e2026]';
      case 1:
        return 'bg-[#C2C0B8] dark:bg-[#323642]';
      case 2:
        return 'bg-[#858585] dark:bg-[#525866]';
      case 3:
        return 'bg-[#404040] dark:bg-[#8e95a5]';
      case 4:
        return 'bg-[#111111] dark:bg-[#ffffff]';
      default:
        return 'bg-[#E6E4DE] dark:bg-[#1e2026]';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'push':
        return <GitCommit size={13} className="text-[#858585] dark:text-[#6B7280]" />;
      case 'pr_open':
        return <GitPullRequest size={13} className="text-[#858585] dark:text-[#6B7280]" />;
      case 'pr_merge':
        return <GitMerge size={13} className="text-purple-600 dark:text-purple-400" />;
      case 'repo_create':
        return <FolderGit2 size={13} className="text-[#858585] dark:text-[#6B7280]" />;
      case 'issue':
        return <AlertCircle size={13} className="text-[#858585] dark:text-[#6B7280]" />;
      case 'release':
        return <Tag size={13} className="text-emerald-600 dark:text-emerald-400" />;
      default:
        return <GitCommit size={13} className="text-[#858585] dark:text-[#6B7280]" />;
    }
  };

  const username = liveData?.username || initialGitHubData.username;
  const repositories = liveData?.repositories ?? initialGitHubData.repositories;
  const contributionsTotal = liveData?.contributions.total ?? initialGitHubData.contributions;
  const periodLabel = liveData?.contributions.periodLabel || '2025–26';
  const pullRequests = liveData?.pullRequests ?? initialGitHubData.pullRequests;
  const issuesClosed = liveData?.issuesClosed ?? initialGitHubData.issuesClosed;
  const recentActivity = liveData?.recentActivity && liveData.recentActivity.length > 0
    ? liveData.recentActivity
    : initialGitHubData.recentActivity;

  // Prepare heatmap columns: either from live parsed weeks (last 24 weeks) or fallback
  const liveWeeks = liveData?.contributions.weeks;
  const weeksToDisplay = liveWeeks && liveWeeks.length > 0 ? liveWeeks.slice(-24) : null;
  const months = liveData?.contributions.months && liveData.contributions.months.length >= 6
    ? liveData.contributions.months.slice(-12)
    : defaultMonths;

  return (
    <section id="github" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          GITHUB
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          07 / GITHUB
        </span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display font-semibold text-lg sm:text-xl tracking-tight text-[#111111] dark:text-white leading-tight">
            Building in public,<br />
            one commit at a time.
          </h3>
          <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] mt-1">
            Most of my experiments, projects, and development work live on GitHub.
          </p>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-xs font-medium hover:bg-[#222222] dark:hover:bg-neutral-200 transition-colors shadow-xs"
        >
          <Github size={13} />
          <span>View GitHub</span>
          <ExternalLink size={11} />
        </a>
      </div>

      {/* GitHub composite dashboard container */}
      <div className="rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-white dark:bg-[#0e1014] shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none p-4 sm:p-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Stats Grid (Col 1-3) */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3">
            <div>
              <div className="text-2xl font-bold text-[#111111] dark:text-white font-mono">
                {contributionsTotal}
              </div>
              <p className="text-[11px] text-[#858585] dark:text-[#6B7280]">
                Contributions in {periodLabel}
              </p>
            </div>

            <div>
              <div className="text-2xl font-bold text-[#111111] dark:text-white font-mono">
                {repositories}
              </div>
              <p className="text-[11px] text-[#858585] dark:text-[#6B7280]">
                Repositories
              </p>
            </div>

            <div>
              <div className="text-2xl font-bold text-[#111111] dark:text-white font-mono">
                {pullRequests}
              </div>
              <p className="text-[11px] text-[#858585] dark:text-[#6B7280]">
                Pull Requests
              </p>
            </div>

            <div>
              <div className="text-2xl font-bold text-[#111111] dark:text-white font-mono">
                {issuesClosed}
              </div>
              <p className="text-[11px] text-[#858585] dark:text-[#6B7280]">
                Issues Closed
              </p>
            </div>
          </div>

          {/* Center Column: GitHub Heatmap Grid (Col 4-8) */}
          <div className="lg:col-span-6 overflow-x-auto pb-2">
            {/* Months Label Header */}
            <div className="flex justify-between text-[9px] font-mono text-[#858585] dark:text-[#6B7280] mb-1.5 pl-6 pr-1">
              {months.map((m, idx) => (
                <span key={`${m}-${idx}`}>{m}</span>
              ))}
            </div>

            {/* Matrix with Day Labels */}
            <div className="flex items-start gap-1.5">
              {/* Day Labels */}
              <div className="flex flex-col justify-between h-[84px] text-[8px] font-mono text-[#858585] dark:text-[#6B7280] select-none pt-0.5">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              {/* Heatmap 7xN Grid */}
              <div className="grid grid-rows-7 grid-flow-col gap-1">
                {weeksToDisplay
                  ? weeksToDisplay.map((week, cIdx) =>
                      // 7 days per week
                      Array.from({ length: 7 }).map((_, rIdx) => {
                        const day = week[rIdx];
                        const level = day ? day.level : 0;
                        const count = day ? day.count : 0;
                        const dateLabel = day ? day.date : `Day ${rIdx + 1}`;
                        return (
                          <div
                            key={`w-${cIdx}-d-${rIdx}`}
                            onMouseEnter={() =>
                              setHoveredCell({
                                date: dateLabel,
                                count,
                              })
                            }
                            onMouseLeave={() => setHoveredCell(null)}
                            className={`w-2.5 h-2.5 rounded-xs ${getCellColor(
                              level
                            )} transition-transform hover:scale-125 cursor-pointer`}
                            title={`${count === 0 ? 'No' : count} contribution${count === 1 ? '' : 's'}${day ? ` on ${day.date}` : ''}`}
                          />
                        );
                      })
                    )
                  : fallbackMatrix.map((row, rIdx) =>
                      row.map((val, cIdx) => (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          onMouseEnter={() =>
                            setHoveredCell({
                              date: `Week ${cIdx + 1}, Day ${rIdx + 1}`,
                              count: val === 0 ? 0 : val * 2,
                            })
                          }
                          onMouseLeave={() => setHoveredCell(null)}
                          className={`w-2.5 h-2.5 rounded-xs ${getCellColor(
                            val
                          )} transition-transform hover:scale-125 cursor-pointer`}
                          title={`${val === 0 ? 'No' : val * 2} contributions`}
                        />
                      ))
                    )}
              </div>
            </div>

            {/* Bottom Caption & Legend */}
            <div className="flex items-center justify-between text-[9px] font-mono text-[#858585] dark:text-[#6B7280] pt-3 mt-2 border-t border-[#E6E4DE] dark:border-[#1e2026]">
              <span>{contributionsTotal} CONTRIBUTIONS · {periodLabel.toUpperCase()}</span>
              <div className="flex items-center gap-1">
                <span>LESS</span>
                <span className="w-2 h-2 rounded-xs bg-[#E6E4DE] dark:bg-[#1e2026]"></span>
                <span className="w-2 h-2 rounded-xs bg-[#C2C0B8] dark:bg-[#323642]"></span>
                <span className="w-2 h-2 rounded-xs bg-[#858585] dark:bg-[#525866]"></span>
                <span className="w-2 h-2 rounded-xs bg-[#404040] dark:bg-[#8e95a5]"></span>
                <span className="w-2 h-2 rounded-xs bg-[#111111] dark:bg-white"></span>
                <span>MORE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Recent Activity Feed (Col 9-12) */}
          <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-[#E6E4DE] dark:border-[#1e2026] pt-4 lg:pt-0 lg:pl-4">
            <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase mb-2.5">
              RECENT ACTIVITY
            </span>

            <div className="space-y-2">
              {recentActivity.map((act, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs">
                  <div className="mt-0.5 shrink-0">{getActivityIcon(act.type)}</div>
                  <div className="min-w-0">
                    <p className="text-[#111111] dark:text-[#f3f4f6] text-[11px] truncate leading-tight">
                      {act.detail}
                    </p>
                    <span className="text-[9px] text-[#858585] dark:text-[#6B7280] font-mono">
                      {act.timeAgo}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 mt-3 border-t border-[#E6E4DE] dark:border-[#1e2026]">
              <a
                href={`https://github.com/${username}?tab=activity`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white font-medium transition-colors"
              >
                <span>View all activity</span>
                <span className="text-[10px]">→</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
