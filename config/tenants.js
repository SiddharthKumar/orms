/**
 * Tenant configuration for Samsung RMS Admin Portal.
 * Exactly three tenants: VM, OAMS, SRMS.
 * All tenant identifiers are lowercase for URL/cookie usage.
 */

export const TENANTS = {
  VM: 'vm',
  OAMS: 'oams',
  SRMS: 'srms',
};

export const VALID_TENANTS = new Set([TENANTS.VM, TENANTS.OAMS, TENANTS.SRMS]);

export const TENANT_CONFIG = {
  [TENANTS.VM]: {
    id: TENANTS.VM,
    label: 'Vehicle Management',
    shortLabel: 'VM',
    cookieName: 'vm_refreshToken',
    source: 'VM',
    accentColor: '#1428A0',
    modules: ['dashboard', 'inventory', 'dealer', 'profile', 'settings'],
  },
  [TENANTS.OAMS]: {
    id: TENANTS.OAMS,
    label: 'Order & Approval Management',
    shortLabel: 'OAMS',
    cookieName: 'oams_refreshToken',
    source: 'OAMS',
    accentColor: '#1428A0',
    modules: ['dashboard', 'orders', 'approval', 'profile', 'settings'],
  },
  [TENANTS.SRMS]: {
    id: TENANTS.SRMS,
    label: 'Service & Repair Management',
    shortLabel: 'SRMS',
    cookieName: 'srms_refreshToken',
    source: 'SRMS',
    accentColor: '#1428A0',
    modules: ['dashboard', 'repair', 'service', 'profile', 'settings'],
  },
};

/**
 * Returns the tenant cookie name for refresh token storage.
 * @param {string} tenant - Lowercase tenant id
 * @returns {string}
 */
export function getRefreshCookieName(tenant) {
  return TENANT_CONFIG[tenant]?.cookieName ?? null;
}

/**
 * Returns the login source identifier sent to the backend.
 * @param {string} tenant - Lowercase tenant id
 * @returns {string}
 */
export function getTenantSource(tenant) {
  return TENANT_CONFIG[tenant]?.source ?? null;
}

/**
 * Validates whether a string is a valid tenant identifier.
 * @param {string} tenant
 * @returns {boolean}
 */
export function isValidTenant(tenant) {
  return VALID_TENANTS.has(tenant);
}
