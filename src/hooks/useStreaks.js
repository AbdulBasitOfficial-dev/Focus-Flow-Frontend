import { useState, useEffect, useCallback } from "react";
import { streaksService } from "../services";

/**
 * Hook for streaks data management
 */
export function useStreaks() {
  const [streaks, setStreaks] = useState([]);
  const [activeStreaks, setActiveStreaks] = useState([]);
  const [longestStreaks, setLongestStreaks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAllStreaks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await streaksService.getAll();
      setStreaks(data);
      return data;
    } catch (err) {
      setError(err.message || "Failed to fetch streaks");
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchActiveStreaks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await streaksService.getActive();
      setActiveStreaks(data);
      return data;
    } catch (err) {
      setError(err.message || "Failed to fetch active streaks");
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchLongestStreaks = useCallback(async (limit = 5) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await streaksService.getLongest(limit);
      setLongestStreaks(data);
      return data;
    } catch (err) {
      setError(err.message || "Failed to fetch longest streaks");
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchStreakByTask = useCallback(async (taskId) => {
    try {
      const data = await streaksService.getByTask(taskId);
      return { success: true, data };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const refreshAll = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [allStreaks, active, longest] = await Promise.all([
        streaksService.getAll(),
        streaksService.getActive(),
        streaksService.getLongest(10),
      ]);
      setStreaks(allStreaks);
      setActiveStreaks(active);
      setLongestStreaks(longest);
    } catch (err) {
      setError(err.message || "Failed to fetch streaks data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  return {
    streaks,
    activeStreaks,
    longestStreaks,
    isLoading,
    error,
    fetchAllStreaks,
    fetchActiveStreaks,
    fetchLongestStreaks,
    fetchStreakByTask,
    refreshAll,
  };
}

export default useStreaks;
