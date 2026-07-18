'use client';

/**
 * usePermission — hook for checking permissions in components.
 */

import { useSelector } from 'react-redux';
import { selectPermissions } from '@/store/slices/authSlice';
import PermissionManager from '@/core/auth/PermissionManager';

/**
 * Returns a permission-checking function bound to the current user's permissions.
 *
 * @returns {{
 *   can: (permission: string) => boolean,
 *   canAll: (permissions: string[]) => boolean,
 *   canAny: (permissions: string[]) => boolean,
 *   permissions: string[],
 * }}
 */
export function usePermission() {
  const permissions = useSelector(selectPermissions);

  return {
    permissions,
    can: (permission) => PermissionManager.can(permission, permissions),
    canAll: (perms) => PermissionManager.canAll(perms, permissions),
    canAny: (perms) => PermissionManager.canAny(perms, permissions),
  };
}
