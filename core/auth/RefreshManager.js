/**
 * RefreshManager — ensures only one token-refresh request executes at a time
 * per tenant, queuing all concurrent requests and retrying them once the new
 * access token is available.
 *
 * Pattern:
 *  - On first 401 for tenant X: call refreshFn, store the Promise.
 *  - Any additional 401s while refresh is in flight: wait on the same Promise.
 *  - After refresh resolves: broadcast new token, drain queue.
 *  - After refresh rejects: broadcast failure, drain queue with error.
 */

class RefreshManagerClass {
  constructor() {
    /**
     * Active refresh promises keyed by tenant.
     * @type {Map<string, Promise<string>>}
     */
    this._refreshing = new Map();
  }

  /**
   * Executes or joins an in-flight refresh for the given tenant.
   *
   * @param {string} tenant - Lowercase tenant id
   * @param {() => Promise<string>} refreshFn - Async function that calls the
   *   refresh endpoint and returns a new access token string.
   * @returns {Promise<string>} Resolves with the new access token.
   */
  refresh(tenant, refreshFn) {
    if (this._refreshing.has(tenant)) {
      // Join the existing in-flight refresh
      return this._refreshing.get(tenant);
    }

    const refreshPromise = refreshFn().finally(() => {
      this._refreshing.delete(tenant);
    });

    this._refreshing.set(tenant, refreshPromise);
    return refreshPromise;
  }

  /**
   * Returns true if a refresh is currently in-flight for the tenant.
   * @param {string} tenant
   * @returns {boolean}
   */
  isRefreshing(tenant) {
    return this._refreshing.has(tenant);
  }

  /**
   * Clears the stored refresh promise for a tenant (e.g. on logout).
   * @param {string} tenant
   */
  clear(tenant) {
    this._refreshing.delete(tenant);
  }
}

const RefreshManager = new RefreshManagerClass();
export default RefreshManager;
