/**
 * uiSlice — stores global UI state.
 *
 * Manages theme, global loading indicators, and modal/dialog state.
 */

import { createSlice } from '@reduxjs/toolkit';
import { THEMES } from '@/config/constants';

const initialState = {
  /** @type {'dark' | 'light'} Active theme */
  theme: THEMES.DARK,
  /** @type {boolean} Global page-level loading indicator */
  globalLoading: false,
  /** @type {string | null} Loading message */
  loadingMessage: null,
  /** @type {Object} Map of open modals by id */
  modals: {},
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme(state, action) {
      state.theme = action.payload;
    },

    toggleTheme(state) {
      state.theme = state.theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
    },

    setGlobalLoading(state, action) {
      state.globalLoading = action.payload.loading;
      state.loadingMessage = action.payload.message ?? null;
    },

    /**
     * Open a modal by id.
     * @param {{ id: string, props?: Object }} action.payload
     */
    openModal(state, action) {
      const { id, props = {} } = action.payload;
      state.modals[id] = { open: true, props };
    },

    /**
     * Close a modal by id.
     * @param {string} action.payload - Modal id
     */
    closeModal(state, action) {
      const id = action.payload;
      if (state.modals[id]) {
        state.modals[id].open = false;
      }
    },

    clearAllModals(state) {
      state.modals = {};
    },
  },
});

export const {
  setTheme,
  toggleTheme,
  setGlobalLoading,
  openModal,
  closeModal,
  clearAllModals,
} = uiSlice.actions;

// Selectors
export const selectTheme = (state) => state.ui.theme;
export const selectGlobalLoading = (state) => state.ui.globalLoading;
export const selectLoadingMessage = (state) => state.ui.loadingMessage;
export const selectModal = (id) => (state) => state.ui.modals[id] ?? { open: false, props: {} };
export const selectIsDark = (state) => state.ui.theme === THEMES.DARK;

export default uiSlice.reducer;
