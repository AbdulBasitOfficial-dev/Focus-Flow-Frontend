import { useState, useEffect, useCallback } from "react";
import {
  milestonesService,
  titlesService,
  dashboardService,
} from "../../../services";

/**
 * Hook for rewards, milestones, and titles management
 */
export function useRewards() {
  const [milestones, setMilestones] = useState([]);
  const [userTitles, setUserTitles] = useState([]);
  const [currentTitle, setCurrentTitle] = useState(null);
  const [nextTitle, setNextTitle] = useState(null);
  const [titleInfo, setTitleInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Get overview first to get total points
      const overview = await dashboardService.getOverview();
      const totalPoints = overview?.score?.totalPoints || 0;

      const [milestoneData, earnedTitles, activeTitle, info, next] =
        await Promise.all([
          milestonesService.getAll(),
          titlesService.getMyTitles(),
          titlesService.getCurrentTitle(),
          titlesService.getTitleInfo(totalPoints),
          titlesService.getNextTitle(totalPoints),
        ]);

      setMilestones(milestoneData);
      setUserTitles(earnedTitles);
      setCurrentTitle(activeTitle);
      setTitleInfo(info);
      setNextTitle(next);
    } catch (err) {
      setError(err.message || "Failed to fetch rewards data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createMilestone = async (data) => {
    try {
      const newMilestone = await milestonesService.create(data);
      setMilestones((prev) => [newMilestone, ...prev]);
      return { success: true, milestone: newMilestone };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const deleteMilestone = async (id) => {
    try {
      await milestonesService.delete(id);
      setMilestones((prev) => prev.filter((m) => m._id !== id));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const changeTitle = async (userTitleId) => {
    try {
      const result = await titlesService.setActiveTitle(userTitleId);
      setCurrentTitle(result);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const generateDefaultMilestones = async (taskId) => {
    try {
      const result = await milestonesService.generateDefaults(taskId);
      // Refresh the milestones list after generation
      await fetchData();
      return { success: true, milestones: result.milestones };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    milestones,
    userTitles,
    currentTitle,
    nextTitle,
    titleInfo,
    isLoading,
    error,
    refreshRewards: fetchData,
    changeTitle,
    createMilestone,
    deleteMilestone,
    generateDefaultMilestones,
  };
}

export default useRewards;
