/**
 * Application-wide constants for Samsung RMS Admin Portal.
 */

export const APP_NAME = 'Samsung RMS';
export const APP_VERSION = '1.0.0';

/** HTTP status codes used across the app */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

/** Request header keys */
export const HEADERS = {
  AUTHORIZATION: 'Authorization',
  X_TENANT: 'X-Tenant',
  CONTENT_TYPE: 'Content-Type',
};

/** Redux state keys */
export const SLICE_NAMES = {
  AUTH: 'auth',
  MENU: 'menu',
  UI: 'ui',
  NOTIFICATION: 'notification',
};

/** Notification severity levels */
export const NOTIFICATION_SEVERITY = {
  SUCCESS: 'success',
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error',
};

/** Theme options */
export const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
};

/** Refresh token window (ms before expiry to proactively refresh) */
export const TOKEN_REFRESH_BUFFER_MS = 60_000; // 1 minute

/** API base URL - override with env variable */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080/api';

/** Proxy header forwarded from proxy.js to identify tenant */
export const PROXY_TENANT_HEADER = 'x-rms-tenant';
