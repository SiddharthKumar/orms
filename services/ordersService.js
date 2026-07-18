/**
 * ordersService — Order management APIs (OAMS tenant).
 */
import apiClient from '@/core/api/ApiManager';

const OrdersService = {
  async getOrders(params = {}) {
    const response = await apiClient.get('/orders', { params });
    return response.data;
  },
  async getOrder(id) {
    const response = await apiClient.get(`/orders/${id}`);
    return response.data;
  },
  async createOrder(data) {
    const response = await apiClient.post('/orders', data);
    return response.data;
  },
  async updateOrder(id, data) {
    const response = await apiClient.put(`/orders/${id}`, data);
    return response.data;
  },
  async cancelOrder(id) {
    const response = await apiClient.post(`/orders/${id}/cancel`);
    return response.data;
  },
};

export default OrdersService;
