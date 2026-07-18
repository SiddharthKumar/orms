/**
 * Route configuration for Samsung RMS Admin Portal.
 * Defines public vs protected routes per tenant.
 */

import { TENANTS } from './tenants';

/** Routes accessible without authentication */
export const PUBLIC_ROUTES = {
  [TENANTS.VM]: ['/vm/login', '/vm/signup'],
  [TENANTS.OAMS]: ['/oams/login', '/oams/signup'],
  [TENANTS.SRMS]: ['/srms/login', '/srms/signup'],
};

/** Default redirect after login per tenant */
export const POST_LOGIN_REDIRECT = {
  [TENANTS.VM]: '/vm/dashboard',
  [TENANTS.OAMS]: '/oams/dashboard',
  [TENANTS.SRMS]: '/srms/dashboard',
};

/** Default redirect when unauthenticated per tenant */
export const LOGIN_REDIRECT = {
  [TENANTS.VM]: '/vm/login',
  [TENANTS.OAMS]: '/oams/login',
  [TENANTS.SRMS]: '/srms/login',
};

/**
 * Checks if a given pathname is a public (unauthenticated) route.
 * @param {string} tenant
 * @param {string} pathname
 * @returns {boolean}
 */
export function isPublicRoute(tenant, pathname) {
  const publicRoutes = PUBLIC_ROUTES[tenant] ?? [];
  return publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + '/')
  );
}

/**
 * Checks if a given pathname is the root of a tenant (e.g. /vm exactly).
 * @param {string} tenant
 * @param {string} pathname
 * @returns {boolean}
 */
export function isTenantRoot(tenant, pathname) {
  return pathname === `/${tenant}` || pathname === `/${tenant}/`;
}
