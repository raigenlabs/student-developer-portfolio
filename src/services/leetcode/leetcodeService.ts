import { NormalizedLeetCodeData } from '../types';
import {
  fetchFromLeetCodeGraphQL,
  fetchFromAlfaLeetCodeProfile,
  fetchFromAlfaLeetCodeSolved,
  validateLeetCodeStats,
} from './leetcodeAdapter';

const CACHE_KEY_PREFIX = 'portfolio_leetcode_snapshot_';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes cache

interface CachedEntry {
  data: NormalizedLeetCodeData;
  timestamp: number;
}

const memoryCache = new Map<string, CachedEntry>();
const inFlightRequests = new Map<string, Promise<NormalizedLeetCodeData>>();

/**
 * Retrieves verified cached snapshot from localStorage
 */
function getPersistentSnapshot(username: string): NormalizedLeetCodeData | null {
  try {
    const raw = localStorage.getItem(`${CACHE_KEY_PREFIX}${username}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedEntry;
    if (parsed && parsed.data) {
      return {
        ...parsed.data,
        isLive: false,
        statusNotice: `Verified snapshot (${new Date(parsed.timestamp).toLocaleDateString()})`,
      };
    }
  } catch {
    // Ignore localStorage errors
  }
  return null;
}

/**
 * Saves verified live data to localStorage
 */
function savePersistentSnapshot(username: string, data: NormalizedLeetCodeData): void {
  try {
    const entry: CachedEntry = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(`${CACHE_KEY_PREFIX}${username}`, JSON.stringify(entry));
  } catch {
    // Ignore localStorage errors
  }
}

/**
 * Fetches real LeetCode stats across all fallback providers with verification
 */
export async function getLeetCodeData(
  username: string,
  bypassCache = false
): Promise<NormalizedLeetCodeData> {
  const cleanUsername = username.trim();
  const cacheKey = cleanUsername.toLowerCase();
  const now = Date.now();

  // Check in-memory cache if not bypassing
  if (!bypassCache) {
    const cached = memoryCache.get(cacheKey);
    if (cached && now - cached.timestamp < CACHE_TTL_MS) {
      return cached.data;
    }
  }

  // Deduplicate in-flight requests
  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey)!;
  }

  const fetchPromise = (async () => {
    const providers = [
      { name: 'alfa-profile', fn: () => fetchFromAlfaLeetCodeProfile(cleanUsername) },
      { name: 'official-graphql', fn: () => fetchFromLeetCodeGraphQL(cleanUsername) },
      { name: 'alfa-solved', fn: () => fetchFromAlfaLeetCodeSolved(cleanUsername) },
    ];

    let lastError: Error | null = null;

    for (const provider of providers) {
      try {
        const data = await provider.fn();
        if (validateLeetCodeStats(data)) {
          memoryCache.set(cacheKey, { data, timestamp: now });
          savePersistentSnapshot(cacheKey, data);
          return data;
        }
      } catch (err) {
        lastError = err as Error;
        // Continue to next provider
      }
    }

    // Fall back to verified persistent snapshot
    const persistentSnapshot = getPersistentSnapshot(cacheKey);
    if (persistentSnapshot) {
      return persistentSnapshot;
    }

    throw lastError || new Error('All LeetCode providers failed');
  })();

  inFlightRequests.set(cacheKey, fetchPromise);

  try {
    return await fetchPromise;
  } finally {
    inFlightRequests.delete(cacheKey);
  }
}
