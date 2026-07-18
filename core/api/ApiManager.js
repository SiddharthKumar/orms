/**
 * ApiManager — single Axios instance with tenant-aware interceptors.
 *
 * Responsibilities:
 * - Automatically inject the correct Authorization header per tenant
 * - Handle 401 responses with a single in-flight token refresh
 * - Retry queued requests after a successful refresh
 * - Reject all queued requests on refresh failure (triggers logout)
 */

import axios from 'axios';
import { API_BASE_URL, PROXY_TENANT_HEADER } from '@/config/constants';
import AuthManager from '@/core/auth/AuthManager';

// ---------------------------------------------------------------------------
// Axios Instance
// ---------------------------------------------------------------------------

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Required for HttpOnly refresh token cookies
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Extracts the active tenant from the current browser path.
 * Falls back to a custom header if set on the request.
 * @param {import('axios').InternalAxiosRequestConfig} config
 * @returns {string | null}
 */
function extractTenantFromRequest(config) {
  // Allow manual override via request config
  if (config.headers?.[PROXY_TENANT_HEADER]) {
    return config.headers[PROXY_TENANT_HEADER].toLowerCase();
  }

  // Derive from the browser URL path (client-side only)
  if (typeof window !== 'undefined') {
    const parts = window.location.pathname.split('/').filter(Boolean);
    return parts[0] ?? null;
  }

  return null;
}

// ---------------------------------------------------------------------------
// Request Interceptor — inject access token
// ---------------------------------------------------------------------------

apiClient.interceptors.request.use(
  (config) => {
    const tenant = extractTenantFromRequest(config);
    if (tenant) {
      const token = AuthManager.getAccessToken(tenant);
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---------------------------------------------------------------------------
// Response Interceptor — handle 401 + token refresh
// ---------------------------------------------------------------------------

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Only handle 401 once per request
    if (error.response?.status !== 401 || originalRequest._retried) {
      return Promise.reject(error);
    }

    originalRequest._retried = true;

    const tenant = extractTenantFromRequest(originalRequest);
    if (!tenant) return Promise.reject(error);

    try {
      // Use RefreshManager via AuthManager to ensure single in-flight refresh
      const newToken = await AuthManager.handleRefresh(tenant, async () => {
        // Dynamically import to avoid circular dependency at module level
        const { default: authService } = await import('@/services/authService');
        const refreshedToken = await authService.refresh(tenant);
        AuthManager.storeSession(tenant, refreshedToken);
        return refreshedToken;
      });

      // Retry original request with new token
      originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      // Refresh failed — clear session and let the caller handle redirect
      AuthManager.clearSession(tenant);

      // Dynamically dispatch logout to Redux store
      if (typeof window !== 'undefined') {
        const { default: store } = await import('@/store').catch(() => ({ default: null }));
        if (store) {
          const { logout } = await import('@/store/slices/authSlice');
          store.dispatch(logout());
        }
        window.location.href = `/${tenant}/login`;
      }

      return Promise.reject(refreshError);
    }
  }
);

export default apiClient;
