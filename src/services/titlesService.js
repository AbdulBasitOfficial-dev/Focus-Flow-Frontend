import apiClient from "./apiClient";

/**
 * Titles API service
 */
export const titlesService = {
  /**
   * Get all system titles
   */
  getAll: async () => {
    const response = await apiClient.get("/titles");
    return response.data;
  },

  /**
   * Get user's earned titles
   */
  getMyTitles: async () => {
    const response = await apiClient.get("/titles/my-titles");
    return response.data;
  },

  /**
   * Get current active title
   */
  getCurrentTitle: async () => {
    const response = await apiClient.get("/titles/my-current");
    return response.data;
  },

  /**
   * Get title info for dashboard
   */
  getTitleInfo: async (points) => {
    const response = await apiClient.get("/titles/my-info", {
      params: { points },
    });
    return response.data;
  },

  /**
   * Set active title
   */
  setActiveTitle: async (userTitleId) => {
    const response = await apiClient.patch(`/titles/set-active/${userTitleId}`);
    return response.data;
  },

  /**
   * Get next title based on current points
   */
  getNextTitle: async (currentPoints) => {
    const response = await apiClient.get("/titles/next", {
      params: { currentPoints },
    });
    return response.data;
  },
};

export default titlesService;
