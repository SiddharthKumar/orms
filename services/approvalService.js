/**
 * approvalService — Approval workflow APIs (OAMS tenant).
 */
import apiClient from '@/core/api/ApiManager';
import { API_PATHS } from '@/core/api/ApiPaths';

const ApprovalService = {
  async getPendingApprovals(params = {}) {
    const response = await apiClient.get(API_PATHS.APPROVALS_PENDING, { params });
    return response.data;
  },
  async getApprovalHistory(params = {}) {
    const response = await apiClient.get(API_PATHS.APPROVALS_HISTORY, { params });
    return response.data;
  },
  async approveRequest(id, comment) {
    const response = await apiClient.post(API_PATHS.APPROVALS_APPROVE(id), { comment });
    return response.data;
  },
  async rejectRequest(id, reason) {
    const response = await apiClient.post(API_PATHS.APPROVALS_REJECT(id), { reason });
    return response.data;
  },
};

export default ApprovalService;
