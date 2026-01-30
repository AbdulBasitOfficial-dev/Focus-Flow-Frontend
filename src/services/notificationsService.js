import apiClient from "./apiClient";

/**
 * Notifications API service
 */
export const notificationsService = {
  /**
   * Get all notifications
   */
  getAll: async (limit = 50, unreadOnly = false) => {
    const response = await apiClient.get("/notifications", {
      params: { limit, unreadOnly },
    });
    return response.data;
  },

  /**
   * Get unread count
   */
  getUnreadCount: async () => {
    const response = await apiClient.get("/notifications/unread-count");
    return response.data;
  },

  /**
   * Mark notification as read
   */
  markAsRead: async (notificationId) => {
    const response = await apiClient.patch(
      `/notifications/${notificationId}/read`,
    );
    return response.data;
  },

  /**
   * Mark all notifications as read
   */
  markAllAsRead: async () => {
    const response = await apiClient.patch("/notifications/read-all");
    return response.data;
  },
};

export default notificationsService;
