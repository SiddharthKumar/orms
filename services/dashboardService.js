/**
 * dashboardService — Dashboard data APIs.
 */
import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const DashboardService = {
  /**
   * Fetches dashboard statistics and KPI cards.
   * GET /dashboard/stats
   * @returns {Promise<Object>}
   */
  async getStats() {
    const response = await apiClient.get(API_PATHS.DASHBOARD_STATS);
    return response.data;
  },

  /**
   * Fetches recent activity feed.
   * GET /dashboard/activity
   * @returns {Promise<Array>}
   */
  async getRecentActivity() {
    const response = await apiClient.get(API_PATHS.DASHBOARD_ACTIVITY);
    return response.data;
  },
};

export default DashboardService;
