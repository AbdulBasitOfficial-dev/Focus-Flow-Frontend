import apiClient from "./apiClient";

/**
 * Daily logs API service
 */
export const dailyLogsService = {
  /**
   * Complete a task for a specific date
   */
  completeTask: async (taskId, date) => {
    const response = await apiClient.post("/daily-logs/complete", {
      taskId,
      date,
    });
    return response.data;
  },

  /**
   * Get logs by date
   */
  getByDate: async (date) => {
    const response = await apiClient.get(`/daily-logs/date/${date}`);
    return response.data;
  },

  /**
   * Get logs by date range
   */
  getByDateRange: async (startDate, endDate) => {
    const response = await apiClient.get("/daily-logs/range", {
      params: { startDate, endDate },
    });
    return response.data;
  },

  /**
   * Get logs by task
   */
  getByTask: async (taskId) => {
    const response = await apiClient.get(`/daily-logs/task/${taskId}`);
    return response.data;
  },

  /**
   * Get completion stats for a task
   */
  getStats: async (taskId) => {
    const response = await apiClient.get(`/daily-logs/stats/${taskId}`);
    return response.data;
  },
};

export default dailyLogsService;
