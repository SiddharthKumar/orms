/**
 * authSlice — stores authenticated user state and permissions.
 *
 * NEVER stores access tokens or refresh tokens.
 * Tokens are managed exclusively by TokenManager (in-memory)
 * and the backend (HttpOnly cookie).
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  /** @type {Object | null} Authenticated user object */
  user: null,
  /** @type {string[]} Array of granted permission strings */
  permissions: [],
  /** @type {boolean} Whether an auth operation is in progress */
  isLoading: false,
  /** @type {string | null} Auth error message */
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * Called on successful login.
     * @param {Object} action.payload
     * @param {Object} action.payload.user
     * @param {string[]} action.payload.permissions
     */
    loginSuccess(state, action) {
      state.user = action.payload.user;
      state.permissions = action.payload.permissions ?? [];
      state.isLoading = false;
      state.error = null;
    },

    /** Called when login/refresh fails */
    loginFailure(state, action) {
      state.user = null;
      state.permissions = [];
      state.isLoading = false;
      state.error = action.payload ?? 'Authentication failed';
    },

    /** Called on logout */
    logout(state) {
      state.user = null;
      state.permissions = [];
      state.isLoading = false;
      state.error = null;
    },

    /** Set loading state during async auth operations */
    setAuthLoading(state, action) {
      state.isLoading = action.payload;
    },

    /** Clear auth error */
    clearAuthError(state) {
      state.error = null;
    },

    /**
     * Update user profile (e.g. after profile edit).
     * @param {Object} action.payload - Partial user fields to update
     */
    updateUser(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
});

export const {
  loginSuccess,
  loginFailure,
  logout,
  setAuthLoading,
  clearAuthError,
  updateUser,
} = authSlice.actions;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectPermissions = (state) => state.auth.permissions;
export const selectIsAuthenticated = (state) => state.auth.user !== null;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
