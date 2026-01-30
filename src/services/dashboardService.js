import apiClient from "./apiClient";

/**
 * Dashboard API service
 */
export const dashboardService = {
  /**
   * Get dashboard overview
   */
  getOverview: async () => {
    const response = await apiClient.get("/dashboard/overview");
    return response.data;
  },

  /**
   * Get tasks with scores and streaks
   */
  getTasks: async () => {
    const response = await apiClient.get("/dashboard/tasks");
    return response.data;
  },

  /**
   * Get history with daily breakdown
   * @param range - e.g., '7d', '14d', '30d', '1w', '1m'
   */
  getHistory: async (range = "7d") => {
    const response = await apiClient.get("/dashboard/history", {
      params: { range },
    });
    return response.data;
  },
};

export default dashboardService;
