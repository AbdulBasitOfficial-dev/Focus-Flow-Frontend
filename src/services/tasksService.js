import apiClient from "./apiClient";

/**
 * Tasks API service
 */
export const tasksService = {
  /**
   * Get all user tasks
   */
  getAll: async () => {
    const response = await apiClient.get("/tasks");
    return response.data;
  },

  /**
   * Get active tasks only
   */
  getActive: async () => {
    const response = await apiClient.get("/tasks/active");
    return response.data;
  },

  /**
   * Get task by ID
   */
  getById: async (taskId) => {
    const response = await apiClient.get(`/tasks/${taskId}`);
    return response.data;
  },

  /**
   * Create new task
   */
  create: async (taskData) => {
    const response = await apiClient.post("/tasks", taskData);
    return response.data;
  },

  /**
   * Update task
   */
  update: async (taskId, data) => {
    const response = await apiClient.patch(`/tasks/${taskId}`, data);
    return response.data;
  },

  /**
   * Delete task (soft delete)
   */
  delete: async (taskId) => {
    const response = await apiClient.delete(`/tasks/${taskId}`);
    return response.data;
  },

  /**
   * Toggle task active status
   */
  toggleActive: async (taskId) => {
    const response = await apiClient.patch(`/tasks/${taskId}/toggle`);
    return response.data;
  },
};

export default tasksService;
