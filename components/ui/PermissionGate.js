'use client';

/**
 * PermissionGate — conditionally renders children based on permission.
 *
 * Usage:
 *   <PermissionGate permission="inventory:create">
 *     <Button>Create Item</Button>
 *   </PermissionGate>
 *
 *   <PermissionGate permissions={['orders:read', 'orders:write']} requireAll>
 *     ...
 *   </PermissionGate>
 */

import { usePermission } from '@/hooks/usePermission';

/**
 * @param {{
 *   permission?: string,
 *   permissions?: string[],
 *   requireAll?: boolean,
 *   fallback?: React.ReactNode,
 *   children: React.ReactNode,
 * }} props
 */
export default function PermissionGate({
  permission,
  permissions = [],
  requireAll = false,
  fallback = null,
  children,
}) {
  const { can, canAll, canAny } = usePermission();

  let hasAccess = false;

  if (permission) {
    hasAccess = can(permission);
  } else if (permissions.length > 0) {
    hasAccess = requireAll ? canAll(permissions) : canAny(permissions);
  } else {
    hasAccess = true; // No permission required
  }

  if (!hasAccess) {
    return fallback;
  }

  return children;
}
