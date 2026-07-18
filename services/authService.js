/**
 * authService — Authentication API calls.
 *
 * All HTTP calls go through ApiManager (Axios singleton).
 * This service only defines the contract with the backend.
 */

import apiClient from '@/core/api/ApiManager';
import { getTenantSource } from '@/config/tenants';

const AuthService = {
  /**
   * Login with username/password for a given tenant.
   *
   * POST /login
   * Body: { username, password, source }
   *
   * Backend response:
   *   { accessToken: string, user: Object, permissions: string[] }
   * Refresh token is set as an HttpOnly cookie by the backend.
   *
   * @param {string} tenant - Lowercase tenant id
   * @param {{ username: string, password: string }} credentials
   * @returns {Promise<{ accessToken: string, user: Object, permissions: string[] }>}
   */
  async login(tenant, { username, password }) {
    const source = getTenantSource(tenant);
    const response = await apiClient.post('/login', {
      username,
      password,
      source,
    });
    return response.data;
  },

  /**
   * Request a new access token using the HttpOnly refresh token cookie.
   * The browser automatically sends the cookie for the correct tenant.
   *
   * POST /refresh
   * Body: { tenant }
   *
   * @param {string} tenant
   * @returns {Promise<string>} New access token
   */
  async refresh(tenant) {
    const response = await apiClient.post('/refresh', { tenant });
    return response.data.accessToken;
  },

  /**
   * Logout — instructs the backend to clear the HttpOnly refresh token cookie.
   *
   * POST /logout
   *
   * @param {string} tenant
   * @returns {Promise<void>}
   */
  async logout(tenant) {
    await apiClient.post('/logout', { tenant });
  },
};

export default AuthService;
