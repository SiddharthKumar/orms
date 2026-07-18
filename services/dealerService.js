/**
 * dealerService — Dealer management APIs (VM tenant).
 */
import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const DealerService = {
  async getDealers(params = {}) {
    const response = await apiClient.get(API_PATHS.DEALERS, { params });
    return response.data;
  },
  async getDealer(id) {
    const response = await apiClient.get(API_PATHS.DEALERS_BY_ID(id));
    return response.data;
  },
  async createDealer(data) {
    const response = await apiClient.post(API_PATHS.DEALERS, data);
    return response.data;
  },
  async updateDealer(id, data) {
    const response = await apiClient.put(API_PATHS.DEALERS_BY_ID(id), data);
    return response.data;
  },
  async deleteDealer(id) {
    await apiClient.delete(API_PATHS.DEALERS_BY_ID(id));
  },
};

export default DealerService;
