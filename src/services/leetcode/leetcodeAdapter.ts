import { NormalizedLeetCodeData, DifficultyMetric } from '../types';

interface RawAlfaUserProfile {
  totalSolved?: number;
  totalQuestions?: number;
  easySolved?: number;
  totalEasy?: number;
  mediumSolved?: number;
  totalMedium?: number;
  hardSolved?: number;
  totalHard?: number;
  ranking?: number;
  matchedUserStats?: {
    acSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
    totalSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
  };
  totalSubmissions?: Array<{ difficulty: string; count: number; submissions: number }>;
}

interface RawAlfaSolved {
  solvedProblem?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
  acSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
  totalSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
}

interface RawGraphQLResponse {
  data?: {
    matchedUser?: {
      username: string;
      submitStats?: {
        acSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
        totalSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
      };
      profile?: {
        ranking?: number;
      };
    };
    allQuestionsCount?: Array<{ difficulty: string; count: number }>;
    userContestRanking?: {
      rating?: number;
      globalRanking?: number;
      topPercentage?: number;
    } | null;
  };
}

/**
 * Calculates difficulty metrics with formatted percentage and numerical ratio
 */
function createDifficultyMetric(solved: number, totalQuestions: number, totalSolved: number): DifficultyMetric {
  const safeSolved = Math.max(0, solved || 0);
  const safeTotal = Math.max(1, totalQuestions || 1000);
  const ratio = totalSolved > 0 ? (safeSolved / totalSolved) * 100 : 0;

  return {
    solved: safeSolved,
    total: safeTotal,
    percentage: ratio.toFixed(1),
    ratio: Math.min(Math.max(ratio, 0), 100),
  };
}

/**
 * Layer 1 Provider: Official LeetCode GraphQL
 */
export async function fetchFromLeetCodeGraphQL(username: string): Promise<NormalizedLeetCodeData> {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        submitStats: submitStatsGlobal {
          acSubmissionNum { difficulty count submissions }
          totalSubmissionNum { difficulty count submissions }
        }
        profile { ranking }
      }
      allQuestionsCount { difficulty count }
      userContestRanking(username: $username) { rating globalRanking topPercentage }
    }
  `;

  const endpoints = ['/api/leetcode-proxy/graphql', 'https://leetcode.com/graphql'];
  let lastError: Error | null = null;

  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { username } }),
      });

      if (!res.ok) continue;

      const json = (await res.json()) as RawGraphQLResponse;
      if (!json.data?.matchedUser) continue;

      const user = json.data.matchedUser;
      const acNums = user.submitStats?.acSubmissionNum || [];
      const totalNums = user.submitStats?.totalSubmissionNum || [];
      const questionCounts = json.data.allQuestionsCount || [];

      const easyItem = acNums.find((d) => d.difficulty.toLowerCase() === 'easy');
      const medItem = acNums.find((d) => d.difficulty.toLowerCase() === 'medium');
      const hardItem = acNums.find((d) => d.difficulty.toLowerCase() === 'hard');
      const allItem = acNums.find((d) => d.difficulty.toLowerCase() === 'all');

      const easySolved = easyItem?.count || 0;
      const mediumSolved = medItem?.count || 0;
      const hardSolved = hardItem?.count || 0;
      const totalSolved = allItem?.count || easySolved + mediumSolved + hardSolved;

      const allQ = questionCounts.find((q) => q.difficulty.toLowerCase() === 'all')?.count || 3150;
      const easyQ = questionCounts.find((q) => q.difficulty.toLowerCase() === 'easy')?.count || 820;
      const medQ = questionCounts.find((q) => q.difficulty.toLowerCase() === 'medium')?.count || 1720;
      const hardQ = questionCounts.find((q) => q.difficulty.toLowerCase() === 'hard')?.count || 710;

      // Calculate acceptance rate
      const totalAcSubmissions = allItem?.submissions || 0;
      const totalAllSubmissions = totalNums.find((d) => d.difficulty.toLowerCase() === 'all')?.submissions || totalAcSubmissions;
      const acceptanceRateNum = totalAllSubmissions > 0 ? (totalAcSubmissions / totalAllSubmissions) * 100 : 0;
      const acceptanceRate = acceptanceRateNum > 0 ? `${acceptanceRateNum.toFixed(1)}%` : '—';

      const ranking = user.profile?.ranking;
      const globalRank = ranking ? `#${ranking.toLocaleString()}` : '#—';

      const contest = json.data.userContestRanking;
      const contestRating = contest?.rating ? Math.round(contest.rating).toLocaleString() : undefined;

      return {
        username,
        totalSolved,
        totalQuestions: allQ,
        easy: createDifficultyMetric(easySolved, easyQ, totalSolved),
        medium: createDifficultyMetric(mediumSolved, medQ, totalSolved),
        hard: createDifficultyMetric(hardSolved, hardQ, totalSolved),
        acceptanceRate,
        contestRating,
        globalRank,
        fetchedAt: new Date().toISOString(),
        source: 'leetcode-official-graphql',
        isLive: true,
      };
    } catch (err) {
      lastError = err as Error;
    }
  }

  throw lastError || new Error('LeetCode GraphQL provider unavailable');
}

/**
 * Layer 2 Provider: Alfa LeetCode UserProfile API
 */
export async function fetchFromAlfaLeetCodeProfile(username: string): Promise<NormalizedLeetCodeData> {
  const res = await fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${encodeURIComponent(username)}`, {
    headers: { Accept: 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`Alfa LeetCode profile fetch failed (${res.status})`);
  }

  const json = (await res.json()) as RawAlfaUserProfile;
  if (typeof json.totalSolved !== 'number') {
    throw new Error('Invalid response structure from Alfa LeetCode API');
  }

  const easySolved = json.easySolved || 0;
  const mediumSolved = json.mediumSolved || 0;
  const hardSolved = json.hardSolved || 0;
  const totalSolved = json.totalSolved || easySolved + mediumSolved + hardSolved;

  const totalQuestions = json.totalQuestions || 4033;
  const totalEasy = json.totalEasy || 961;
  const totalMedium = json.totalMedium || 2105;
  const totalHard = json.totalHard || 967;

  // Compute acceptance rate
  let acceptanceRate = '—';
  const acAll = json.matchedUserStats?.acSubmissionNum?.find((d) => d.difficulty.toLowerCase() === 'all')?.submissions;
  const totalSubAll = json.matchedUserStats?.totalSubmissionNum?.find((d) => d.difficulty.toLowerCase() === 'all')?.submissions;

  if (acAll && totalSubAll && totalSubAll > 0) {
    acceptanceRate = `${((acAll / totalSubAll) * 100).toFixed(1)}%`;
  }

  const ranking = json.ranking;
  const globalRank = ranking ? `#${ranking.toLocaleString()}` : '#—';

  return {
    username,
    totalSolved,
    totalQuestions,
    easy: createDifficultyMetric(easySolved, totalEasy, totalSolved),
    medium: createDifficultyMetric(mediumSolved, totalMedium, totalSolved),
    hard: createDifficultyMetric(hardSolved, totalHard, totalSolved),
    acceptanceRate,
    globalRank,
    fetchedAt: new Date().toISOString(),
    source: 'alfa-leetcode-profile',
    isLive: true,
  };
}

/**
 * Layer 3 Provider: Alfa LeetCode Solved API (Fallback)
 */
export async function fetchFromAlfaLeetCodeSolved(username: string): Promise<NormalizedLeetCodeData> {
  const res = await fetch(`https://alfa-leetcode-api.onrender.com/${encodeURIComponent(username)}/solved`, {
    headers: { Accept: 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`Alfa LeetCode solved fetch failed (${res.status})`);
  }

  const json = (await res.json()) as RawAlfaSolved;
  const totalSolved = json.solvedProblem || 0;
  const easySolved = json.easySolved || 0;
  const mediumSolved = json.mediumSolved || 0;
  const hardSolved = json.hardSolved || 0;

  let acceptanceRate = '—';
  const acAll = json.acSubmissionNum?.find((d) => d.difficulty.toLowerCase() === 'all')?.submissions;
  const totalSubAll = json.totalSubmissionNum?.find((d) => d.difficulty.toLowerCase() === 'all')?.submissions;
  if (acAll && totalSubAll && totalSubAll > 0) {
    acceptanceRate = `${((acAll / totalSubAll) * 100).toFixed(1)}%`;
  }

  return {
    username,
    totalSolved,
    totalQuestions: 4033,
    easy: createDifficultyMetric(easySolved, 961, totalSolved),
    medium: createDifficultyMetric(mediumSolved, 2105, totalSolved),
    hard: createDifficultyMetric(hardSolved, 967, totalSolved),
    acceptanceRate,
    globalRank: '#—',
    fetchedAt: new Date().toISOString(),
    source: 'alfa-leetcode-solved',
    isLive: true,
  };
}

/**
 * Validates normalized statistics consistency
 */
export function validateLeetCodeStats(data: NormalizedLeetCodeData): boolean {
  if (!data || typeof data.totalSolved !== 'number' || data.totalSolved < 0) {
    return false;
  }
  const sum = data.easy.solved + data.medium.solved + data.hard.solved;
  if (data.totalSolved > 0 && sum !== data.totalSolved) {
    // If there's an internal disagreement, auto-correct totalSolved to the verified sum
    data.totalSolved = sum;
  }
  return true;
}
