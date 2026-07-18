/**
 * menuService — fetches the dynamic sidebar menu from the backend.
 */

import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const MenuService = {
  /**
   * Fetch menu structure. 
   * Note: The interceptor automatically injects the correct tenant context 
   * into the request, so the backend returns the menu specific to the active tenant.
   * 
   * @returns {Promise<Array>} Array of menu items
   */
  async getMenu() {
    const response = await apiClient.get(API_PATHS.MENU);
    return response.data;
  },
};

export default MenuService;
