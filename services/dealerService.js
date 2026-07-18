/**
 * dealerService — Dealer management APIs (VM tenant).
 */
import apiClient from '@/core/api/ApiManager';

const DealerService = {
  async getDealers(params = {}) {
    const response = await apiClient.get('/dealers', { params });
    return response.data;
  },
  async getDealer(id) {
    const response = await apiClient.get(`/dealers/${id}`);
    return response.data;
  },
  async createDealer(data) {
    const response = await apiClient.post('/dealers', data);
    return response.data;
  },
  async updateDealer(id, data) {
    const response = await apiClient.put(`/dealers/${id}`, data);
    return response.data;
  },
  async deleteDealer(id) {
    await apiClient.delete(`/dealers/${id}`);
  },
};

export default DealerService;
