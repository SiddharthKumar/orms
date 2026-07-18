/**
 * authService — Authentication API calls.
 *
 * All HTTP calls go through ApiManager (Axios singleton).
 * This service only defines the contract with the backend.
 */

import apiClient from '@/core/api/ApiManager';
import { getTenantSource } from '@/config/tenants';
import { API_PATHS } from '@/core/api/ApiPaths';

const AuthService = {
  async getAppToken(tenant, credentials) {
    const source = getTenantSource(tenant);
    const response = await apiClient.post(API_PATHS.APP_TOKEN, {
      ...credentials,
      source,
    });
    return response.data;
  },

  async registerUser(tenant, payload) {
    const source = getTenantSource(tenant);
    const response = await apiClient.post(API_PATHS.REGISTER, {
      ...payload,
      source,
    });
    return response.data;
  },

  async login(tenant, { username, password }) {
    const source = getTenantSource(tenant);
    const response = await apiClient.post(API_PATHS.LOGIN, {
      username,
      password,
      source,
    });
    return response.data;
  },

  async refresh(tenant) {
    const response = await apiClient.post(API_PATHS.REFRESH, { tenant });
    return response.data.accessToken;
  },

  async logout(tenant) {
    await apiClient.post(API_PATHS.LOGOUT, { tenant });
  },
};

export default AuthService;
