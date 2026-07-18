/**
 * inventoryService — Inventory management APIs (VM tenant).
 * Permission required: inventory:read / inventory:write
 */
import apiClient from '@/core/api/ApiManager';

const InventoryService = {
  async getInventory(params = {}) {
    const response = await apiClient.get('/inventory', { params });
    return response.data;
  },
  async getInventoryItem(id) {
    const response = await apiClient.get(`/inventory/${id}`);
    return response.data;
  },
  async createInventoryItem(data) {
    const response = await apiClient.post('/inventory', data);
    return response.data;
  },
  async updateInventoryItem(id, data) {
    const response = await apiClient.put(`/inventory/${id}`, data);
    return response.data;
  },
  async deleteInventoryItem(id) {
    await apiClient.delete(`/inventory/${id}`);
  },
};

export default InventoryService;
