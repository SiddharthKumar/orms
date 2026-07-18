/**
 * inventoryService — Inventory management APIs (VM tenant).
 * Permission required: inventory:read / inventory:write
 */
import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const InventoryService = {
  async getInventory(params = {}) {
    const response = await apiClient.get(API_PATHS.INVENTORY, { params });
    return response.data;
  },
  async getInventoryItem(id) {
    const response = await apiClient.get(API_PATHS.INVENTORY_BY_ID(id));
    return response.data;
  },
  async createInventoryItem(data) {
    const response = await apiClient.post(API_PATHS.INVENTORY, data);
    return response.data;
  },
  async updateInventoryItem(id, data) {
    const response = await apiClient.put(API_PATHS.INVENTORY_BY_ID(id), data);
    return response.data;
  },
  async deleteInventoryItem(id) {
    await apiClient.delete(API_PATHS.INVENTORY_BY_ID(id));
  },
};

export default InventoryService;
