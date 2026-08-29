import {
  NormalizedGitHubData,
  ContributionDay,
  ContributionData,
  GitHubActivityItem,
} from '../types';
import { formatRelativeTime } from '../../utils/timeAgo';

interface RawGitHubProfile {
  login: string;
  name?: string;
  avatar_url?: string;
  bio?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
}

interface RawGitHubEvent {
  id: string;
  type: string;
  repo?: { name: string; url: string };
  payload?: {
    action?: string;
    ref?: string;
    ref_type?: string;
    commits?: Array<{ message: string }>;
    pull_request?: { title: string; number: number; merged?: boolean };
    issue?: { title: string; number: number };
    release?: { name: string; tag_name: string };
  };
  created_at: string;
}

interface JogruberContributionResponse {
  total: { [year: string]: number } | number;
  contributions: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Normalizes an array of daily contributions into a 7x24 or 7x52 column grid of weeks
 * and extracts corresponding month headers.
 */
export function normalizeContributions(days: ContributionDay[]): ContributionData {
  if (!days || days.length === 0) {
    return {
      total: 0,
      periodLabel: 'Last 12 Months',
      days: [],
      weeks: [],
      months: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
    };
  }

  // Calculate total count
  const total = days.reduce((sum, d) => sum + (d.count || 0), 0);

  // Determine period label
  const firstDate = new Date(days[0].date);
  const lastDate = new Date(days[days.length - 1].date);
  const startYear = firstDate.getFullYear();
  const endYear = lastDate.getFullYear();
  const periodLabel = startYear === endYear ? `${startYear}` : `${startYear}–${String(endYear).slice(-2)}`;

  // Organize days into calendar columns (weeks from Sunday/Monday)
  // Each column has 7 days (day 0 to day 6)
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of days) {
    const d = new Date(day.date);
    const dayOfWeek = d.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat

    if (dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  // Derive distinct month headers across the period
  const distinctMonths: string[] = [];
  let lastMonth = -1;
  for (const week of weeks) {
    if (week.length > 0) {
      const monthIdx = new Date(week[0].date).getMonth();
      if (monthIdx !== lastMonth) {
        distinctMonths.push(MONTH_NAMES[monthIdx]);
        lastMonth = monthIdx;
      }
    }
  }

  // If there are fewer than 12 months detected or if we want standard 12 months
  const months = distinctMonths.length >= 6 ? distinctMonths : [
    'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'
  ];

  return {
    total,
    periodLabel,
    days,
    weeks,
    months,
  };
}

/**
 * Maps raw GitHub Public Events into clean, normalized recent activity items
 */
export function mapGitHubEvents(events: RawGitHubEvent[]): GitHubActivityItem[] {
  if (!Array.isArray(events)) return [];

  const activityList: GitHubActivityItem[] = [];

  for (const evt of events) {
    if (activityList.length >= 6) break;

    const repoShort = evt.repo?.name ? evt.repo.name.split('/').pop() || evt.repo.name : 'repository';
    const timeAgo = formatRelativeTime(evt.created_at);

    switch (evt.type) {
      case 'PushEvent': {
        const commitCount = evt.payload?.commits?.length || 1;
        const branch = evt.payload?.ref ? evt.payload.ref.replace('refs/heads/', '') : 'main';
        activityList.push({
          id: evt.id,
          type: 'push',
          repo: repoShort,
          detail: `Pushed ${commitCount} commit${commitCount > 1 ? 's' : ''} to ${branch}`,
          timeAgo,
          date: evt.created_at,
          url: `https://github.com/${evt.repo?.name}`,
        });
        break;
      }
      case 'CreateEvent': {
        const refType = evt.payload?.ref_type || 'repository';
        const refName = evt.payload?.ref;
        if (refType === 'repository') {
          activityList.push({
            id: evt.id,
            type: 'repo_create',
            repo: repoShort,
            detail: `Created repository ${repoShort}`,
            timeAgo,
            date: evt.created_at,
            url: `https://github.com/${evt.repo?.name}`,
          });
        } else if (refType === 'branch') {
          activityList.push({
            id: evt.id,
            type: 'push',
            repo: repoShort,
            detail: `Created branch ${refName || 'feature'} on ${repoShort}`,
            timeAgo,
            date: evt.created_at,
            url: `https://github.com/${evt.repo?.name}`,
          });
        }
        break;
      }
      case 'PullRequestEvent': {
        const action = evt.payload?.action;
        const prNumber = evt.payload?.pull_request?.number || 1;
        const prTitle = evt.payload?.pull_request?.title || '';
        const isMerged = evt.payload?.pull_request?.merged || action === 'closed';

        if (isMerged) {
          activityList.push({
            id: evt.id,
            type: 'pr_merge',
            repo: repoShort,
            detail: `Merged pull request #${prNumber}${prTitle ? ` (${prTitle})` : ''}`,
            timeAgo,
            date: evt.created_at,
            url: `https://github.com/${evt.repo?.name}/pull/${prNumber}`,
          });
        } else {
          activityList.push({
            id: evt.id,
            type: 'pr_open',
            repo: repoShort,
            detail: `Opened pull request #${prNumber}${prTitle ? ` (${prTitle})` : ''}`,
            timeAgo,
            date: evt.created_at,
            url: `https://github.com/${evt.repo?.name}/pull/${prNumber}`,
          });
        }
        break;
      }
      case 'IssuesEvent': {
        const action = evt.payload?.action || 'opened';
        const issueNum = evt.payload?.issue?.number || 1;
        activityList.push({
          id: evt.id,
          type: 'issue',
          repo: repoShort,
          detail: `${action === 'closed' ? 'Closed' : 'Opened'} issue #${issueNum}`,
          timeAgo,
          date: evt.created_at,
          url: `https://github.com/${evt.repo?.name}/issues/${issueNum}`,
        });
        break;
      }
      case 'ReleaseEvent': {
        const releaseName = evt.payload?.release?.name || evt.payload?.release?.tag_name || 'release';
        activityList.push({
          id: evt.id,
          type: 'release',
          repo: repoShort,
          detail: `Released ${releaseName} on ${repoShort}`,
          timeAgo,
          date: evt.created_at,
          url: `https://github.com/${evt.repo?.name}/releases`,
        });
        break;
      }
      default:
        // Skip unrendered activity types
        break;
    }
  }

  return activityList;
}

/**
 * Fetches and normalizes live GitHub profile, contribution, and activity data.
 */
export async function fetchGitHubProfileData(username: string): Promise<NormalizedGitHubData> {
  const cleanUsername = username.trim();

  // 1. Fetch User Profile
  const profilePromise = fetch(`https://api.github.com/users/${cleanUsername}`, {
    headers: { Accept: 'application/vnd.github.v3+json' },
  }).then(async (res) => {
    if (!res.ok) throw new Error(`GitHub user profile fetch failed (${res.status})`);
    return (await res.json()) as RawGitHubProfile;
  });

  // 2. Fetch Contributions Calendar
  const contributionsPromise = fetch(
    `https://github-contributions-api.jogruber.de/v4/${cleanUsername}?y=last`,
    { headers: { Accept: 'application/json' } }
  )
    .then(async (res) => {
      if (!res.ok) throw new Error(`Contributions fetch failed (${res.status})`);
      return (await res.json()) as JogruberContributionResponse;
    })
    .catch(async () => {
      // Fallback: fetch without query param
      const altRes = await fetch(`https://github-contributions-api.jogruber.de/v4/${cleanUsername}`);
      if (!altRes.ok) throw new Error('Contributions API unavailable');
      return (await altRes.json()) as JogruberContributionResponse;
    });

  // 3. Fetch User Events
  const eventsPromise = fetch(`https://api.github.com/users/${cleanUsername}/events?per_page=20`, {
    headers: { Accept: 'application/vnd.github.v3+json' },
  })
    .then(async (res) => {
      if (!res.ok) return [] as RawGitHubEvent[];
      return (await res.json()) as RawGitHubEvent[];
    })
    .catch(() => [] as RawGitHubEvent[]);

  // 4. Fetch PR Count & Closed Issues via Search API (with graceful fallback)
  const prSearchPromise = fetch(
    `https://api.github.com/search/issues?q=author:${cleanUsername}+type:pr`,
    { headers: { Accept: 'application/vnd.github.v3+json' } }
  )
    .then(async (res) => {
      if (!res.ok) return 0;
      const json = await res.json();
      return typeof json.total_count === 'number' ? json.total_count : 0;
    })
    .catch(() => 0);

  const issuesClosedPromise = fetch(
    `https://api.github.com/search/issues?q=author:${cleanUsername}+type:issue+state:closed`,
    { headers: { Accept: 'application/vnd.github.v3+json' } }
  )
    .then(async (res) => {
      if (!res.ok) return 0;
      const json = await res.json();
      return typeof json.total_count === 'number' ? json.total_count : 0;
    })
    .catch(() => 0);

  // Await promises with Promise.allSettled for maximum partial failure resilience
  const [profileResult, contribResult, eventsResult, prResult, issuesResult] =
    await Promise.allSettled([
      profilePromise,
      contributionsPromise,
      eventsPromise,
      prSearchPromise,
      issuesClosedPromise,
    ]);

  if (profileResult.status === 'rejected') {
    throw new Error(profileResult.reason?.message || 'Could not fetch GitHub profile');
  }

  const profile = profileResult.value;
  const rawContribs = contribResult.status === 'fulfilled' ? contribResult.value : null;
  const rawEvents = eventsResult.status === 'fulfilled' ? eventsResult.value : [];
  const pullRequests = prResult.status === 'fulfilled' ? prResult.value : 0;
  const issuesClosed = issuesResult.status === 'fulfilled' ? issuesResult.value : 0;

  // Process contribution days
  let contributionDays: ContributionDay[] = [];
  if (rawContribs && Array.isArray(rawContribs.contributions)) {
    contributionDays = rawContribs.contributions.map((c) => ({
      date: c.date,
      count: c.count,
      level: Math.min(Math.max(c.level, 0), 4) as 0 | 1 | 2 | 3 | 4,
    }));
  }

  const contributions = normalizeContributions(contributionDays);
  const recentActivity = mapGitHubEvents(rawEvents);

  return {
    username: profile.login || cleanUsername,
    displayName: profile.name || profile.login || cleanUsername,
    avatarUrl: profile.avatar_url || '',
    bio: profile.bio || '',
    repositories: typeof profile.public_repos === 'number' ? profile.public_repos : 0,
    pullRequests,
    issuesClosed,
    contributions,
    recentActivity,
    fetchedAt: new Date().toISOString(),
    source: 'github-official-api',
    isLive: true,
  };
}
