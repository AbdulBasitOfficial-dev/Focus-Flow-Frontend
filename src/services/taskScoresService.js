import apiClient from "./apiClient";

/**
 * Task Scores API service
 */
export const taskScoresService = {
  /**
   * Get all scores for the current user
   * GET /task-scores
   */
  getAll: async () => {
    const response = await apiClient.get("/task-scores");
    return response.data;
  },

  /**
   * Get total points for the current user
   * GET /task-scores/total
   */
  getTotal: async () => {
    const response = await apiClient.get("/task-scores/total");
    return response.data;
  },

  /**
   * Get score for a specific task
   * GET /task-scores/task/:taskId
   */
  getByTask: async (taskId) => {
    const response = await apiClient.get(`/task-scores/task/${taskId}`);
    return response.data;
  },

  /**
   * Get the leaderboard
   * GET /task-scores/leaderboard
   * @param {number} limit - Maximum number of results
   */
  getLeaderboard: async (limit = 10) => {
    const response = await apiClient.get("/task-scores/leaderboard", {
      params: { limit },
    });
    return response.data;
  },
};

export default taskScoresService;
