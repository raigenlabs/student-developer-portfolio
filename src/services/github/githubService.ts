import { NormalizedGitHubData } from '../types';
import { fetchGitHubProfileData } from './githubAdapter';

const CACHE_KEY_PREFIX = 'portfolio_github_snapshot_';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes fresh cache

interface CachedEntry {
  data: NormalizedGitHubData;
  timestamp: number;
}

// In-memory cache & in-flight request map for request deduplication
const memoryCache = new Map<string, CachedEntry>();
const inFlightRequests = new Map<string, Promise<NormalizedGitHubData>>();

/**
 * Retrieves cached verified snapshot from local persistence if available
 */
function getPersistentSnapshot(username: string): NormalizedGitHubData | null {
  try {
    const raw = localStorage.getItem(`${CACHE_KEY_PREFIX}${username}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedEntry;
    if (parsed && parsed.data) {
      return {
        ...parsed.data,
        isLive: false,
      };
    }
  } catch {
    // Fail silently on private browsing / quota issues
  }
  return null;
}

/**
 * Saves real fetched snapshot to local persistence
 */
function savePersistentSnapshot(username: string, data: NormalizedGitHubData): void {
  try {
    const entry: CachedEntry = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(`${CACHE_KEY_PREFIX}${username}`, JSON.stringify(entry));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Coordinates fetching real GitHub profile data with caching and deduplication.
 */
export async function getGitHubData(
  username: string,
  bypassCache = false
): Promise<NormalizedGitHubData> {
  const cleanUsername = username.trim();
  const cacheKey = cleanUsername.toLowerCase();
  const now = Date.now();

  // Check in-memory cache
  if (!bypassCache) {
    const cached = memoryCache.get(cacheKey);
    if (cached && now - cached.timestamp < CACHE_TTL_MS) {
      return cached.data;
    }
  }

  // Deduplicate concurrent requests
  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey)!;
  }

  const fetchPromise = (async () => {
    try {
      const liveData = await fetchGitHubProfileData(cleanUsername);

      // Save to memory cache and storage
      memoryCache.set(cacheKey, { data: liveData, timestamp: now });
      savePersistentSnapshot(cacheKey, liveData);

      return liveData;
    } catch (err) {
      // Fall back to verified snapshot if live fetch failed
      const snapshot = getPersistentSnapshot(cacheKey);
      if (snapshot) {
        return snapshot;
      }
      throw err;
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, fetchPromise);
  return fetchPromise;
}
