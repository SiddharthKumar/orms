/**
 * core/api/ApiPaths.js
 * Centralized list of all API endpoints used in the application.
 */

export const API_PATHS = {
  // Auth
  APP_TOKEN: '/app-token',
  LOGIN: '/login',
  REGISTER: '/register',
  REFRESH: '/refresh',
  LOGOUT: '/logout',

  // Menu
  MENU: '/menu',

  // Dashboard
  DASHBOARD_STATS: '/dashboard/stats',
  DASHBOARD_ACTIVITY: '/dashboard/activity',

  // Inventory
  INVENTORY: '/inventory',
  INVENTORY_BY_ID: (id) => `/inventory/${id}`,

  // Orders
  ORDERS: '/orders',
  ORDERS_BY_ID: (id) => `/orders/${id}`,
  ORDERS_CANCEL: (id) => `/orders/${id}/cancel`,

  // Approvals
  APPROVALS_PENDING: '/approvals/pending',
  APPROVALS_HISTORY: '/approvals/history',
  APPROVALS_APPROVE: (id) => `/approvals/${id}/approve`,
  APPROVALS_REJECT: (id) => `/approvals/${id}/reject`,

  // Dealers
  DEALERS: '/dealers',
  DEALERS_BY_ID: (id) => `/dealers/${id}`,

  // Repairs
  REPAIRS: '/repairs',
  REPAIRS_BY_ID: (id) => `/repairs/${id}`,
  REPAIRS_STATUS: (id) => `/repairs/${id}/status`,

  // Service Requests
  SERVICE_REQUESTS: '/service-requests',
  SERVICE_REQUESTS_BY_ID: (id) => `/service-requests/${id}`,
  SERVICE_REQUESTS_CLOSE: (id) => `/service-requests/${id}/close`,
};
