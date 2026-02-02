import apiClient from "./apiClient";

/**
 * Milestones API service
 */
export const milestonesService = {
  /**
   * Get all milestones for the user
   */
  getAll: async () => {
    const response = await apiClient.get("/milestones");
    return response.data;
  },

  /**
   * Get already achieved milestones
   */
  getAchieved: async () => {
    const response = await apiClient.get("/milestones/achieved");
    return response.data;
  },

  /**
   * Get pending milestones
   */
  getPending: async () => {
    const response = await apiClient.get("/milestones/pending");
    return response.data;
  },

  /**
   * Get milestones for a specific task
   */
  getByTask: async (taskId) => {
    const response = await apiClient.get(`/milestones/task/${taskId}`);
    return response.data;
  },

  /**
   * Get specific milestone by ID
   */
  getById: async (id) => {
    const response = await apiClient.get(`/milestones/${id}`);
    return response.data;
  },

  /**
   * Create a milestone
   */
  create: async (milestoneData) => {
    const response = await apiClient.post("/milestones", milestoneData);
    return response.data;
  },

  /**
   * Update a milestone
   */
  update: async (id, milestoneData) => {
    const response = await apiClient.patch(`/milestones/${id}`, milestoneData);
    return response.data;
  },

  /**
   * Delete a milestone
   */
  delete: async (id) => {
    const response = await apiClient.delete(`/milestones/${id}`);
    return response.data;
  },

  /**
   * Generate default system milestones for a task
   */
  generateDefaults: async (taskId) => {
    const response = await apiClient.post(
      `/milestones/task/${taskId}/generate-defaults`,
    );
    return response.data;
  },
};

export default milestonesService;
