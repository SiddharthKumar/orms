/**
 * serviceService — Service center APIs (SRMS tenant).
 */
import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const ServiceRequestService = {
  async getServiceRequests(params = {}) {
    const response = await apiClient.get(API_PATHS.SERVICE_REQUESTS, { params });
    return response.data;
  },
  async getServiceRequestById(id) {
    const response = await apiClient.get(API_PATHS.SERVICE_REQUESTS_BY_ID(id));
    return response.data;
  },
  async createServiceRequest(data) {
    const response = await apiClient.post(API_PATHS.SERVICE_REQUESTS, data);
    return response.data;
  },
  async updateServiceRequest(id, data) {
    const response = await apiClient.put(API_PATHS.SERVICE_REQUESTS_BY_ID(id), data);
    return response.data;
  },
  async closeServiceRequest(id, resolution) {
    const response = await apiClient.post(API_PATHS.SERVICE_REQUESTS_CLOSE(id), { resolution });
    return response.data;
  },
};

export default ServiceRequestService;
