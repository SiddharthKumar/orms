/**
 * PermissionManager — evaluates whether a user has the required permission.
 *
 * Permissions are strings in the format: "resource:action"
 * Examples:  "inventory:read", "orders:approve", "dealer:create"
 *
 * The wildcard "*" grants all permissions.
 */

class PermissionManagerClass {
  /**
   * Returns true if userPermissions includes the required permission.
   *
   * @param {string} required - Permission string to check (e.g. "inventory:read")
   * @param {string[]} userPermissions - Array of granted permission strings
   * @returns {boolean}
   */
  can(required, userPermissions) {
    if (!required || !Array.isArray(userPermissions)) return false;
    if (userPermissions.includes('*')) return true;
    return userPermissions.includes(required);
  }

  /**
   * Returns true if the user has ALL of the specified permissions.
   *
   * @param {string[]} required
   * @param {string[]} userPermissions
   * @returns {boolean}
   */
  canAll(required, userPermissions) {
    if (!Array.isArray(required) || !Array.isArray(userPermissions))
      return false;
    return required.every((perm) => this.can(perm, userPermissions));
  }

  /**
   * Returns true if the user has ANY of the specified permissions.
   *
   * @param {string[]} required
   * @param {string[]} userPermissions
   * @returns {boolean}
   */
  canAny(required, userPermissions) {
    if (!Array.isArray(required) || !Array.isArray(userPermissions))
      return false;
    return required.some((perm) => this.can(perm, userPermissions));
  }

  /**
   * Filters a list of menu items by the user's permissions.
   * Each menu item may optionally declare a `permission` field.
   *
   * @param {Array<{permission?: string}>} menuItems
   * @param {string[]} userPermissions
   * @returns {Array}
   */
  filterMenu(menuItems, userPermissions) {
    if (!Array.isArray(menuItems)) return [];
    return menuItems.filter((item) => {
      if (!item.permission) return true;
      return this.can(item.permission, userPermissions);
    });
  }
}

const PermissionManager = new PermissionManagerClass();
export default PermissionManager;
