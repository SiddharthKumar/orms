'use client';

/**
 * useAuth — hook for accessing auth state and actions.
 *
 * Wraps Redux auth slice selectors and provides login/logout actions.
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import {
  selectUser,
  selectPermissions,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  loginSuccess,
  loginFailure,
  logout as logoutAction,
  setAuthLoading,
  clearAuthError,
} from '@/store/slices/authSlice';
import { clearMenu } from '@/store/slices/menuSlice';
import AuthManager from '@/core/auth/AuthManager';
import AuthService from '@/services/authService';
import { useTenant } from './useTenant';

/**
 * @returns {{
 *   user: Object|null,
 *   permissions: string[],
 *   isAuthenticated: boolean,
 *   isLoading: boolean,
 *   error: string|null,
 *   login: (credentials: {username: string, password: string}) => Promise<void>,
 *   logout: () => Promise<void>,
 *   clearError: () => void,
 * }}
 */
export function useAuth() {
  const dispatch = useDispatch();
  const tenant = useTenant();

  const user = useSelector(selectUser);
  const permissions = useSelector(selectPermissions);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const login = useCallback(
    async ({ username, password }) => {
      try {
        dispatch(setAuthLoading(true));
        const data = await AuthService.login(tenant, { username, password });
        // Store access token in memory only
        AuthManager.storeSession(tenant, data.accessToken);
        // Store user + permissions in Redux (never tokens)
        dispatch(loginSuccess({ user: data.user, permissions: data.permissions }));
      } catch (err) {
        const message =
          err?.response?.data?.message ?? err?.message ?? 'Login failed';
        dispatch(loginFailure(message));
        throw err;
      }
    },
    [dispatch, tenant]
  );

  const logout = useCallback(async () => {
    try {
      await AuthService.logout(tenant);
    } catch {
      // Logout failure should not block local session clear
    } finally {
      AuthManager.clearSession(tenant);
      dispatch(logoutAction());
      dispatch(clearMenu());
    }
  }, [dispatch, tenant]);

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  return {
    user,
    permissions,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    clearError,
  };
}
