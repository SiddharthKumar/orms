/**
 * AuthManager — orchestrates the authentication lifecycle.
 *
 * Responsibilities:
 *  - Coordinate login (call authService, store token, dispatch Redux)
 *  - Coordinate logout (clear token, dispatch Redux)
 *  - Determine if a tenant session is active (token in memory)
 *  - Provide the current tenant's access token for API calls
 *
 * AuthManager does NOT store tokens directly — it delegates to TokenManager.
 * AuthManager does NOT make HTTP calls directly — it delegates to authService.
 */

import TokenManager from './TokenManager';
import RefreshManager from './RefreshManager';

class AuthManagerClass {
  /**
   * Stores the access token returned by the backend after login.
   *
   * @param {string} tenant - Lowercase tenant id
   * @param {string} accessToken - JWT access token (memory-only)
   */
  storeSession(tenant, accessToken) {
    TokenManager.set(tenant, accessToken);
  }

  /**
   * Clears the in-memory session for the given tenant.
   * Refresh token (cookie) is cleared server-side via logout endpoint.
   *
   * @param {string} tenant
   */
  clearSession(tenant) {
    TokenManager.clear(tenant);
    RefreshManager.clear(tenant);
  }

  /**
   * Clears all tenant sessions (e.g. global logout).
   */
  clearAllSessions() {
    TokenManager.clearAll();
  }

  /**
   * Returns true if an in-memory access token exists for the tenant.
   *
   * @param {string} tenant
   * @returns {boolean}
   */
  isAuthenticated(tenant) {
    return TokenManager.has(tenant);
  }

  /**
   * Returns the current access token for the tenant, or null.
   *
   * @param {string} tenant
   * @returns {string | null}
   */
  getAccessToken(tenant) {
    return TokenManager.get(tenant);
  }

  /**
   * Handles a 401 response by triggering a token refresh.
   * Uses RefreshManager to prevent duplicate refresh requests.
   *
   * @param {string} tenant
   * @param {() => Promise<string>} refreshFn - Calls the refresh endpoint,
   *   stores the new token, returns new access token string.
   * @returns {Promise<string>}
   */
  handleRefresh(tenant, refreshFn) {
    return RefreshManager.refresh(tenant, refreshFn);
  }
}

const AuthManager = new AuthManagerClass();
export default AuthManager;
