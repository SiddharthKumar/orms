/**
 * menuSlice — stores the dynamically fetched sidebar menu.
 *
 * Menu items are loaded from the backend per tenant after login.
 * No hardcoded navigation — the menu is entirely data-driven.
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  /** @type {Array} Hierarchical menu items */
  items: [],
  /** @type {boolean} Whether the menu is being fetched */
  isLoading: false,
  /** @type {string | null} Fetch error */
  error: null,
  /** @type {boolean} Whether sidebar is collapsed */
  collapsed: false,
};

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    /**
     * Stores fetched menu items.
     * @param {Array} action.payload - Menu items array
     */
    setMenuItems(state, action) {
      state.items = action.payload ?? [];
      state.isLoading = false;
      state.error = null;
    },

    setMenuLoading(state, action) {
      state.isLoading = action.payload;
    },

    setMenuError(state, action) {
      state.error = action.payload;
      state.isLoading = false;
    },

    clearMenu(state) {
      state.items = [];
      state.isLoading = false;
      state.error = null;
    },

    toggleSidebar(state) {
      state.collapsed = !state.collapsed;
    },

    setSidebarCollapsed(state, action) {
      state.collapsed = action.payload;
    },
  },
});

export const {
  setMenuItems,
  setMenuLoading,
  setMenuError,
  clearMenu,
  toggleSidebar,
  setSidebarCollapsed,
} = menuSlice.actions;

// Selectors
export const selectMenuItems = (state) => state.menu.items;
export const selectMenuLoading = (state) => state.menu.isLoading;
export const selectMenuError = (state) => state.menu.error;
export const selectSidebarCollapsed = (state) => state.menu.collapsed;

export default menuSlice.reducer;
