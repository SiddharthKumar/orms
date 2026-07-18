/**
 * ordersService — Order management APIs (OAMS tenant).
 */
import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const OrdersService = {
  async getOrders(params = {}) {
    const response = await apiClient.get(API_PATHS.ORDERS, { params });
    return response.data;
  },
  async getOrder(id) {
    const response = await apiClient.get(API_PATHS.ORDERS_BY_ID(id));
    return response.data;
  },
  async createOrder(data) {
    const response = await apiClient.post(API_PATHS.ORDERS, data);
    return response.data;
  },
  async updateOrder(id, data) {
    const response = await apiClient.put(API_PATHS.ORDERS_BY_ID(id), data);
    return response.data;
  },
  async cancelOrder(id) {
    const response = await apiClient.post(API_PATHS.ORDERS_CANCEL(id));
    return response.data;
  },
};

export default OrdersService;
