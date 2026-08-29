/**
 * Normalized data models and provenance contracts for external developer profiles
 */

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: ContributionDay[];
}

export interface ContributionData {
  total: number;
  periodLabel: string;
  days: ContributionDay[];
  weeks: ContributionDay[][]; // 52 columns of 7 days (or whatever length available)
  months: string[];
}

export interface GitHubActivityItem {
  id: string;
  type: 'push' | 'pr_open' | 'pr_merge' | 'repo_create' | 'issue' | 'release';
  repo: string;
  detail: string;
  timeAgo: string;
  date: string;
  url?: string;
}

export interface NormalizedGitHubData {
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  repositories: number;
  pullRequests: number;
  issuesClosed: number;
  contributions: ContributionData;
  recentActivity: GitHubActivityItem[];
  fetchedAt: string;
  source: string;
  isLive: boolean;
}

export interface DifficultyMetric {
  solved: number;
  total: number;
  percentage: string;
  ratio: number; // 0..100 numeric
}

export interface NormalizedLeetCodeData {
  username: string;
  totalSolved: number;
  totalQuestions: number;
  easy: DifficultyMetric;
  medium: DifficultyMetric;
  hard: DifficultyMetric;
  acceptanceRate: string;
  contestRating?: string;
  contestRanking?: string;
  topPercentage?: string;
  globalRank: string;
  fetchedAt: string;
  source: string;
  isLive: boolean;
  statusNotice?: string;
}

export interface ServiceResponse<T> {
  data: T;
  isLive: boolean;
  source: string;
  error?: string;
}
