import apiClient from "./apiClient";

/**
 * Authentication API service
 */
export const authService = {
  /**
   * Login user
   * POST /users/login
   */
  login: async (email, password) => {
    const response = await apiClient.post("/users/login", { email, password });
    return response.data;
  },

  /**
   * Register new user
   * POST /users/signup
   */
  register: async (userData) => {
    const response = await apiClient.post("/users/signup", userData);
    return response.data;
  },

  /**
   * Get current user profile
   * GET /users/me
   */
  getProfile: async () => {
    const response = await apiClient.get("/users/me");
    return response.data;
  },

  /**
   * Update user profile
   * PATCH /users/:userId
   */
  updateProfile: async (userId, data) => {
    const response = await apiClient.patch(`/users/${userId}`, data);
    return response.data;
  },

  /**
   * Logout user (Client-side mainly, until backend supports token revocation)
   */
  logout: async () => {
    // Currently backend might not have a specific /logout endpoint that does anything
    // since it's stateless JWT, but we can call it if it exists.
    // For now, we mainly clear the token in the store/context.
    console.log("Logged out locally");
  },
};

export default authService;
