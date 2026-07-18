/**
 * dashboardService — Dashboard data APIs.
 */
import apiClient from '@/core/api/ApiManager';

const DashboardService = {
  /**
   * Fetches dashboard statistics and KPI cards.
   * GET /dashboard/stats
   * @returns {Promise<Object>}
   */
  async getStats() {
    const response = await apiClient.get('/dashboard/stats');
    return response.data;
  },

  /**
   * Fetches recent activity feed.
   * GET /dashboard/activity
   * @returns {Promise<Array>}
   */
  async getRecentActivity() {
    const response = await apiClient.get('/dashboard/activity');
    return response.data;
  },
};

export default DashboardService;
