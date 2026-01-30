import { useState, useCallback } from "react";
import { dailyLogsService } from "../services";

/**
 * Hook for completing tasks
 */
export function useCompleteTask() {
  const [isLoading, setIsLoading] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [error, setError] = useState(null);

  const completeTask = useCallback(async (taskId, date) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await dailyLogsService.completeTask(taskId, date);
      setLastResult(result);
      return { success: true, result };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearLastResult = useCallback(() => {
    setLastResult(null);
    setError(null);
  }, []);

  return {
    completeTask,
    isLoading,
    lastResult,
    error,
    clearLastResult,
  };
}

export default useCompleteTask;
