/**
 * proxy.js — Next.js 16 Proxy (replaces middleware).
 *
 * Responsibilities (ONLY structural — no business logic):
 * 1. Tenant validation: only /vm, /oams, /srms are valid tenant paths
 * 2. Public route detection: /[tenant]/login bypasses auth check
 * 3. Cookie validation: check for refresh token cookie presence
 * 4. Redirect: unauthenticated → login, authenticated on login → dashboard
 *
 * No business logic. No token validation. No API calls.
 */

import { NextResponse } from 'next/server';
import { VALID_TENANTS, getRefreshCookieName } from './config/tenants';
import { isPublicRoute, isTenantRoot, LOGIN_REDIRECT, POST_LOGIN_REDIRECT } from './config/routes';
import { PROXY_TENANT_HEADER } from './config/constants';

/**
 * @param {import('next/server').NextRequest} request
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Extract the first path segment (potential tenant)
  const segments = pathname.split('/').filter(Boolean);
  const potentialTenant = segments[0];

  // If the path doesn't start with a known tenant, let it through
  // (handles /, /_next/*, /favicon.ico, /api/*, etc.)
  if (!potentialTenant || !VALID_TENANTS.has(potentialTenant)) {
    // If it's the root, redirect to /vm (default tenant)
    if (pathname === '/') {
      return NextResponse.redirect(new URL('/vm/login', request.url));
    }
    // All other non-tenant paths are passed through (or will 404)
    return NextResponse.next();
  }

  const tenant = potentialTenant;

  // Forward tenant to the application via request header
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(PROXY_TENANT_HEADER, tenant);

  // Redirect tenant root (e.g. /vm) to /vm/login or /vm/dashboard
  if (isTenantRoot(tenant, pathname)) {
    const cookieName = getRefreshCookieName(tenant);
    const hasRefreshCookie = request.cookies.has(cookieName);
    const destination = hasRefreshCookie
      ? POST_LOGIN_REDIRECT[tenant]
      : LOGIN_REDIRECT[tenant];
    return NextResponse.redirect(new URL(destination, request.url));
  }

  // Public routes (e.g. /vm/login) — always allow
  if (isPublicRoute(tenant, pathname)) {
    // If already authenticated, redirect to dashboard
    const cookieName = getRefreshCookieName(tenant);
    if (request.cookies.has(cookieName)) {
      return NextResponse.redirect(
        new URL(POST_LOGIN_REDIRECT[tenant], request.url)
      );
    }
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  // Protected routes — check for refresh token cookie
  const cookieName = getRefreshCookieName(tenant);
  if (!request.cookies.has(cookieName)) {
    // No refresh token → redirect to tenant login
    const loginUrl = new URL(LOGIN_REDIRECT[tenant], request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated — proceed with tenant header
  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, sitemap.xml, robots.txt
     * - public assets
     */
    '/((?!_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico|css|js|woff|woff2|ttf|eot)).*)',
  ],
};
