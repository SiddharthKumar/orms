/**
 * TokenManager — manages in-memory access tokens per tenant.
 *
 * Access tokens are NEVER stored in localStorage, sessionStorage, or cookies.
 * They live only in this module-level Map for the lifetime of the browser session.
 *
 * Usage:
 *   TokenManager.set('vm', 'eyJ...')
 *   TokenManager.get('vm')          // → token string or null
 *   TokenManager.clear('vm')
 *   TokenManager.clearAll()
 */

class TokenManagerClass {
  constructor() {
    /** @type {Map<string, string>} tenant → accessToken */
    this._tokens = new Map();
  }

  /**
   * Stores the access token for the given tenant.
   * @param {string} tenant - Lowercase tenant id (vm | oams | srms)
   * @param {string} token  - JWT access token
   */
  set(tenant, token) {
    if (!tenant || !token) return;
    this._tokens.set(tenant, token);
  }

  /**
   * Retrieves the access token for the given tenant.
   * @param {string} tenant
   * @returns {string | null}
   */
  get(tenant) {
    return this._tokens.get(tenant) ?? null;
  }

  /**
   * Returns true if a token exists for the tenant.
   * @param {string} tenant
   * @returns {boolean}
   */
  has(tenant) {
    return this._tokens.has(tenant);
  }

  /**
   * Removes the access token for the given tenant.
   * @param {string} tenant
   */
  clear(tenant) {
    this._tokens.delete(tenant);
  }

  /**
   * Removes all stored access tokens.
   */
  clearAll() {
    this._tokens.clear();
  }
}

// Singleton — one instance per browser session
const TokenManager = new TokenManagerClass();
export default TokenManager;
