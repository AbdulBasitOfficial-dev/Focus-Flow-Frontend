import apiClient from "./apiClient";

/**
 * Streaks API service
 */
export const streaksService = {
  /**
   * Get all streaks for the current user
   * GET /streaks
   */
  getAll: async () => {
    const response = await apiClient.get("/streaks");
    return response.data;
  },

  /**
   * Get active streaks only
   * GET /streaks/active
   */
  getActive: async () => {
    const response = await apiClient.get("/streaks/active");
    return response.data;
  },

  /**
   * Get longest streaks
   * GET /streaks/longest
   * @param {number} limit - Maximum number of results
   */
  getLongest: async (limit = 5) => {
    const response = await apiClient.get("/streaks/longest", {
      params: { limit },
    });
    return response.data;
  },

  /**
   * Get streak for a specific task
   * GET /streaks/task/:taskId
   */
  getByTask: async (taskId) => {
    const response = await apiClient.get(`/streaks/task/${taskId}`);
    return response.data;
  },
};

export default streaksService;
