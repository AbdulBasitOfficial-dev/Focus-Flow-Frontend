import axios from "axios";
import config from "../config";

/**
 * Axios instance configured with base URL and interceptors
 */
const apiClient = axios.create({
  baseURL: config.apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

/**
 * Retry configuration
 */
const RETRY_CONFIG = {
  maxRetries: 3,
  retryDelay: 1000, // Base delay in ms
  retryableStatuses: [408, 429, 500, 502, 503, 504],
};

/**
 * Delay helper with exponential backoff
 */
const delay = (ms, attempt) =>
  new Promise((resolve) => setTimeout(resolve, ms * Math.pow(2, attempt)));

/**
 * Check if request should be retried
 */
const shouldRetry = (error, attempt) => {
  if (attempt >= RETRY_CONFIG.maxRetries) return false;

  // Retry on network errors
  if (!error.response) return true;

  // Retry on specific status codes
  return RETRY_CONFIG.retryableStatuses.includes(error.response.status);
};

/**
 * Request interceptor - adds JWT token to all requests
 */
apiClient.interceptors.request.use(
  (requestConfig) => {
    const token = localStorage.getItem(config.tokenKey);
    if (token) {
      requestConfig.headers.Authorization = `Bearer ${token}`;
    }
    // Add retry count to config
    requestConfig.retryCount = requestConfig.retryCount || 0;
    return requestConfig;
  },
  (error) => {
    return Promise.reject(error);
  },
);

/**
 * Response interceptor - handles token expiry, errors, and retry logic
 */
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle retry logic
    if (shouldRetry(error, originalRequest.retryCount)) {
      originalRequest.retryCount += 1;
      console.warn(
        `Retrying request (attempt ${originalRequest.retryCount}/${RETRY_CONFIG.maxRetries}):`,
        originalRequest.url,
      );
      await delay(RETRY_CONFIG.retryDelay, originalRequest.retryCount - 1);
      return apiClient(originalRequest);
    }

    // Handle 401 Unauthorized - logout user
    if (error.response?.status === 401) {
      localStorage.removeItem(config.tokenKey);
      localStorage.removeItem(config.refreshTokenKey);
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }

    // Handle other errors
    const errorMessage =
      error.response?.data?.message || error.message || "An error occurred";

    return Promise.reject({
      status: error.response?.status,
      message: errorMessage,
      data: error.response?.data,
      isRetryExhausted: originalRequest.retryCount >= RETRY_CONFIG.maxRetries,
    });
  },
);

export default apiClient;
