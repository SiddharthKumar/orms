/**
 * repairService — Repair management APIs (SRMS tenant).
 */
import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const RepairService = {
  async getRepairs(params = {}) {
    const response = await apiClient.get(API_PATHS.REPAIRS, { params });
    return response.data;
  },
  async getRepairById(id) {
    const response = await apiClient.get(API_PATHS.REPAIRS_BY_ID(id));
    return response.data;
  },
  async createRepair(data) {
    const response = await apiClient.post(API_PATHS.REPAIRS, data);
    return response.data;
  },
  async updateStatus(id, status, notes) {
    const response = await apiClient.patch(API_PATHS.REPAIRS_STATUS(id), { status, notes });
    return response.data;
  },
};

export default RepairService;
