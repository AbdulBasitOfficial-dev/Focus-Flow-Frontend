import { useState, useEffect, useCallback } from "react";
import { dashboardService } from "../services";

/**
 * Hook for dashboard data
 */
export function useDashboard() {
  const [overview, setOverview] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [history, setHistory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOverview = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getOverview();
      setOverview(data);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getTasks();
      setTasks(data);
      return data;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async (range = "7d") => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getHistory(range);
      setHistory(data);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    setIsLoading(true);
    try {
      const [overviewData, tasksData] = await Promise.all([
        dashboardService.getOverview(),
        dashboardService.getTasks(),
      ]);
      setOverview(overviewData);
      setTasks(tasksData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  return {
    overview,
    tasks,
    history,
    isLoading,
    error,
    fetchOverview,
    fetchTasks,
    fetchHistory,
    refreshAll,
  };
}

export default useDashboard;
