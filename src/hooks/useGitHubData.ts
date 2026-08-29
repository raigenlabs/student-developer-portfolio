import { useState, useEffect, useCallback, useRef } from 'react';
import { NormalizedGitHubData } from '../services/types';
import { getGitHubData } from '../services/github/githubService';

export function useGitHubData(username: string) {
  const [data, setData] = useState<NormalizedGitHubData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useRef<boolean>(true);

  const loadData = useCallback(async (bypassCache = false) => {
    if (!username) return;
    setLoading(true);
    setError(null);

    try {
      const result = await getGitHubData(username, bypassCache);
      if (isMounted.current) {
        setData(result);
        setLoading(false);
      }
    } catch (err) {
      if (isMounted.current) {
        setError(err instanceof Error ? err.message : 'Failed to load GitHub data');
        setLoading(false);
      }
    }
  }, [username]);

  useEffect(() => {
    isMounted.current = true;
    loadData(false);
    return () => {
      isMounted.current = false;
    };
  }, [loadData]);

  const refresh = useCallback(() => {
    return loadData(true);
  }, [loadData]);

  return {
    data,
    loading,
    error,
    refresh,
    isLive: data?.isLive ?? false,
  };
}
