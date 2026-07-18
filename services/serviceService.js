/**
 * serviceService — Service center APIs (SRMS tenant).
 */
import apiClient from '@/core/api/ApiManager';

const ServiceService = {
  async getServiceRequests(params = {}) {
    const response = await apiClient.get('/service-requests', { params });
    return response.data;
  },
  async getServiceRequest(id) {
    const response = await apiClient.get(`/service-requests/${id}`);
    return response.data;
  },
  async createServiceRequest(data) {
    const response = await apiClient.post('/service-requests', data);
    return response.data;
  },
  async updateServiceRequest(id, data) {
    const response = await apiClient.put(`/service-requests/${id}`, data);
    return response.data;
  },
  async closeServiceRequest(id, resolution) {
    const response = await apiClient.post(`/service-requests/${id}/close`, { resolution });
    return response.data;
  },
};

export default ServiceService;
