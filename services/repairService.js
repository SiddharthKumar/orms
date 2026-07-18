/**
 * repairService — Repair management APIs (SRMS tenant).
 */
import apiClient from '@/core/api/ApiManager';

const RepairService = {
  async getRepairs(params = {}) {
    const response = await apiClient.get('/repairs', { params });
    return response.data;
  },
  async getRepair(id) {
    const response = await apiClient.get(`/repairs/${id}`);
    return response.data;
  },
  async createRepair(data) {
    const response = await apiClient.post('/repairs', data);
    return response.data;
  },
  async updateRepairStatus(id, status, notes) {
    const response = await apiClient.patch(`/repairs/${id}/status`, { status, notes });
    return response.data;
  },
};

export default RepairService;
