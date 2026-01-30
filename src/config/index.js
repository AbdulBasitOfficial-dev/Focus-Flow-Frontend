// Environment configuration for FocusFlow
const config = {
  // API Configuration
  apiUrl: import.meta.env.VITE_API_URL || "http://127.0.0.1:3000/api",

  // App Configuration
  appName: "FocusFlow",
  appVersion: "1.0.0",

  // Feature Flags
  features: {
    notifications: true,
    leaderboard: true,
    darkMode: true,
  },

  // Token Configuration
  tokenKey: "focusflow_token",
  refreshTokenKey: "focusflow_refresh_token",

  // Pagination Defaults
  defaultPageSize: 10,

  // Date Format
  dateFormat: "YYYY-MM-DD",

  // Streak Milestones
  streakMilestones: [7, 14, 30, 60, 100],
};

export default config;
