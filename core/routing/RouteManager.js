/**
 * RouteManager — validates tenant, module, and permission access.
 *
 * Used by client-side AuthGuard to determine whether a user can access
 * a given route. Proxy (proxy.js) handles only structural validation.
 */

import { VALID_TENANTS, TENANT_CONFIG } from '@/config/tenants';
import PermissionManager from '@/core/auth/PermissionManager';

/**
 * Module-to-required-permission map.
 * Each module declares the minimum permission needed to access it.
 */
const MODULE_PERMISSIONS = {
  dashboard: null,           // No permission required — all authenticated users
  profile: null,
  settings: null,
  inventory: 'inventory:read',
  dealer: 'dealer:read',
  orders: 'orders:read',
  approval: 'approval:read',
  repair: 'repair:read',
  service: 'service:read',
};

class RouteManagerClass {
  /**
   * Extracts the tenant segment from a pathname.
   * e.g. "/vm/dashboard" → "vm"
   *
   * @param {string} pathname
   * @returns {string | null}
   */
  extractTenant(pathname) {
    const parts = pathname.split('/').filter(Boolean);
    return parts[0] ?? null;
  }

  /**
   * Extracts the module segment from a pathname.
   * e.g. "/vm/dashboard" → "dashboard"
   *
   * @param {string} pathname
   * @returns {string | null}
   */
  extractModule(pathname) {
    const parts = pathname.split('/').filter(Boolean);
    return parts[1] ?? null;
  }

  /**
   * Validates whether the tenant exists.
   *
   * @param {string} tenant
   * @returns {boolean}
   */
  isValidTenant(tenant) {
    return VALID_TENANTS.has(tenant);
  }

  /**
   * Validates whether the module belongs to the tenant.
   *
   * @param {string} tenant
   * @param {string} module
   * @returns {boolean}
   */
  isValidModule(tenant, module) {
    if (!module) return true; // root path is always valid
    const config = TENANT_CONFIG[tenant];
    if (!config) return false;
    return config.modules.includes(module);
  }

  /**
   * Validates whether the user has permission to access the module.
   *
   * @param {string} module
   * @param {string[]} userPermissions
   * @returns {boolean}
   */
  hasModulePermission(module, userPermissions) {
    const required = MODULE_PERMISSIONS[module];
    if (!required) return true; // no permission required
    return PermissionManager.can(required, userPermissions);
  }

  /**
   * Full access validation: tenant → module → permission.
   *
   * @param {string} tenant
   * @param {string} module
   * @param {string[]} userPermissions
   * @returns {{ valid: boolean, reason: string }}
   */
  validateAccess(tenant, module, userPermissions) {
    if (!this.isValidTenant(tenant)) {
      return { valid: false, reason: 'INVALID_TENANT' };
    }
    if (module && !this.isValidModule(tenant, module)) {
      return { valid: false, reason: 'INVALID_MODULE' };
    }
    if (module && !this.hasModulePermission(module, userPermissions)) {
      return { valid: false, reason: 'FORBIDDEN' };
    }
    return { valid: true, reason: null };
  }
}

const RouteManager = new RouteManagerClass();
export default RouteManager;
