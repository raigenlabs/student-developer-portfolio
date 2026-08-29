import { useState, useEffect, useCallback, useRef } from 'react';
import { NormalizedLeetCodeData } from '../services/types';
import { getLeetCodeData } from '../services/leetcode/leetcodeService';

export function useLeetCodeData(username: string) {
  const [data, setData] = useState<NormalizedLeetCodeData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const isMounted = useRef<boolean>(true);

  const loadData = useCallback(async (bypassCache = false, isUserTriggered = false) => {
    if (!username) return;

    if (isUserTriggered) {
      setIsSyncing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const result = await getLeetCodeData(username, bypassCache);
      if (isMounted.current) {
        setData(result);
        setLoading(false);
        setIsSyncing(false);
        setLastSyncTime(new Date());
      }
    } catch (err) {
      if (isMounted.current) {
        setError(err instanceof Error ? err.message : 'Failed to load LeetCode data');
        setLoading(false);
        setIsSyncing(false);
      }
    }
  }, [username]);

  useEffect(() => {
    isMounted.current = true;
    loadData(false, false);
    return () => {
      isMounted.current = false;
    };
  }, [loadData]);

  const syncStats = useCallback(() => {
    if (isSyncing) return Promise.resolve();
    return loadData(true, true);
  }, [loadData, isSyncing]);

  return {
    data,
    loading,
    isSyncing,
    error,
    lastSyncTime,
    syncStats,
    isLive: data?.isLive ?? false,
  };
}
