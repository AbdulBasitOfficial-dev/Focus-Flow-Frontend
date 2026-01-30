import { useState, useEffect, useCallback } from "react";
import { taskScoresService } from "../services";

/**
 * Hook for task scores and leaderboard management
 */
export function useLeaderboard() {
  const [scores, setScores] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchScores = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await taskScoresService.getAll();
      setScores(data);
      return data;
    } catch (err) {
      setError(err.message || "Failed to fetch scores");
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchTotalPoints = useCallback(async () => {
    try {
      const data = await taskScoresService.getTotal();
      setTotalPoints(data.totalPoints || data || 0);
      return data;
    } catch (err) {
      setError(err.message || "Failed to fetch total points");
      return 0;
    }
  }, []);

  const fetchLeaderboard = useCallback(async (limit = 10) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await taskScoresService.getLeaderboard(limit);
      setLeaderboard(data);
      return data;
    } catch (err) {
      setError(err.message || "Failed to fetch leaderboard");
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchScoreByTask = useCallback(async (taskId) => {
    try {
      const data = await taskScoresService.getByTask(taskId);
      return { success: true, data };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const refreshAll = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [scoresData, totalData, leaderboardData] = await Promise.all([
        taskScoresService.getAll(),
        taskScoresService.getTotal(),
        taskScoresService.getLeaderboard(20),
      ]);
      setScores(scoresData);
      setTotalPoints(totalData.totalPoints || totalData || 0);
      setLeaderboard(leaderboardData);
    } catch (err) {
      setError(err.message || "Failed to fetch scores data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  return {
    scores,
    totalPoints,
    leaderboard,
    isLoading,
    error,
    fetchScores,
    fetchTotalPoints,
    fetchLeaderboard,
    fetchScoreByTask,
    refreshAll,
  };
}

export default useLeaderboard;
