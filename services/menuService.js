/**
 * menuService — fetches the dynamic sidebar menu from the backend.
 */

import apiClient from '@/core/api/ApiManager';

const MenuService = {
  /**
   * Fetches the menu configuration for the current user and tenant.
   * Menu items include labels, icons, paths, and optional permission checks.
   *
   * GET /menu
   *
   * @returns {Promise<Array>} Menu items array
   */
  async getMenu() {
    const response = await apiClient.get('/menu');
    return response.data;
  },
};

export default MenuService;
