'use client';

/**
 * useMenu — hook for accessing and fetching the sidebar menu.
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect } from 'react';
import {
  selectMenuItems,
  selectMenuLoading,
  selectMenuError,
  selectSidebarCollapsed,
  setMenuItems,
  setMenuLoading,
  setMenuError,
  clearMenu,
  toggleSidebar,
} from '@/store/slices/menuSlice';
import { selectPermissions } from '@/store/slices/authSlice';
import MenuService from '@/services/menuService';
import PermissionManager from '@/core/auth/PermissionManager';

/**
 * @param {{ autoFetch?: boolean }} options
 */
export function useMenu({ autoFetch = false } = {}) {
  const dispatch = useDispatch();
  const allItems = useSelector(selectMenuItems);
  const isLoading = useSelector(selectMenuLoading);
  const error = useSelector(selectMenuError);
  const collapsed = useSelector(selectSidebarCollapsed);
  const permissions = useSelector(selectPermissions);

  // Filter menu items by permission
  const items = PermissionManager.filterMenu(allItems, permissions);

  const fetchMenu = useCallback(async () => {
    try {
      dispatch(setMenuLoading(true));
      const data = await MenuService.getMenu();
      dispatch(setMenuItems(data));
    } catch (err) {
      dispatch(setMenuError(err?.message ?? 'Failed to load menu'));
    }
  }, [dispatch]);

  const resetMenu = useCallback(() => {
    dispatch(clearMenu());
  }, [dispatch]);

  const toggle = useCallback(() => {
    dispatch(toggleSidebar());
  }, [dispatch]);

  useEffect(() => {
    if (autoFetch && allItems.length === 0 && !isLoading) {
      fetchMenu();
    }
  }, [autoFetch, allItems.length, isLoading, fetchMenu]);

  return { items, isLoading, error, collapsed, fetchMenu, resetMenu, toggle };
}
