/**
 * StorageManager — safe cookie/session helpers.
 *
 * Note: Access tokens are NEVER stored here.
 * This class provides helpers for non-sensitive session metadata only
 * (e.g., theme preferences, UI state).
 *
 * For cookie-based auth (refresh tokens), those are HttpOnly cookies
 * set exclusively by the backend — not accessible via JavaScript.
 */

class StorageManagerClass {
  /**
   * Safely reads from sessionStorage (SSR-safe).
   * @param {string} key
   * @returns {string | null}
   */
  getSession(key) {
    if (typeof window === 'undefined') return null;
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  }

  /**
   * Safely writes to sessionStorage (SSR-safe).
   * @param {string} key
   * @param {string} value
   */
  setSession(key, value) {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      // Quota exceeded or private browsing — fail silently
    }
  }

  /**
   * Removes a sessionStorage item.
   * @param {string} key
   */
  removeSession(key) {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.removeItem(key);
    } catch {
      // Fail silently
    }
  }

  /**
   * Safely reads from localStorage (SSR-safe).
   * Only use for non-sensitive UI preferences.
   * @param {string} key
   * @returns {string | null}
   */
  getLocal(key) {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  /**
   * Safely writes to localStorage (SSR-safe).
   * Only use for non-sensitive UI preferences.
   * @param {string} key
   * @param {string} value
   */
  setLocal(key, value) {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Fail silently
    }
  }

  /**
   * Removes a localStorage item.
   * @param {string} key
   */
  removeLocal(key) {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Fail silently
    }
  }
}

const StorageManager = new StorageManagerClass();
export default StorageManager;
