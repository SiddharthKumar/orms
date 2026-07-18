/**
 * approvalService — Approval workflow APIs (OAMS tenant).
 */
import apiClient from '@/core/api/ApiManager';

const ApprovalService = {
  async getPendingApprovals(params = {}) {
    const response = await apiClient.get('/approvals/pending', { params });
    return response.data;
  },
  async getApprovalHistory(params = {}) {
    const response = await apiClient.get('/approvals/history', { params });
    return response.data;
  },
  async approveRequest(id, comment) {
    const response = await apiClient.post(`/approvals/${id}/approve`, { comment });
    return response.data;
  },
  async rejectRequest(id, reason) {
    const response = await apiClient.post(`/approvals/${id}/reject`, { reason });
    return response.data;
  },
};

export default ApprovalService;
