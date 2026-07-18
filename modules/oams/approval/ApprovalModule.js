'use client';

/**
 * ApprovalModule — OAMS tenant: Approval workflow management.
 */

import { useEffect, useState } from 'react';
import PermissionGate from '@/components/ui/PermissionGate';
import ApprovalService from '@/services/approvalService';
import styles from './approval.module.scss';

export default function ApprovalModule() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    ApprovalService.getPendingApprovals()
      .then((data) => { if (!cancelled) setPending(data ?? []); })
      .catch(() => { if (!cancelled) setPending([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const handleApprove = async (id) => {
    try {
      await ApprovalService.approveRequest(id, '');
      setPending((prev) => prev.filter((item) => item.id !== id));
    } catch {
      // Handle error
    }
  };

  const handleReject = async (id) => {
    try {
      await ApprovalService.rejectRequest(id, '');
      setPending((prev) => prev.filter((item) => item.id !== id));
    } catch {
      // Handle error
    }
  };

  return (
    <div className={styles.approval}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Approvals</h1>
          <p className={styles.pageSubtitle}>
            Pending approvals: <strong className={styles.pendingCount}>{pending.length}</strong>
          </p>
        </div>
      </div>

      <div className={styles.approvalList}>
        {loading ? (
          Array.from({ length: 3 }, (_, i) => (
            <div key={i} className={styles.cardSkeleton} aria-busy="true" />
          ))
        ) : pending.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">✅</span>
            <p className={styles.emptyText}>No pending approvals. All caught up!</p>
          </div>
        ) : (
          pending.map((item, i) => (
            <div key={item.id ?? i} className={styles.approvalCard}>
              <div className={styles.approvalMeta}>
                <span className={styles.approvalType}>{item.type ?? 'Request'}</span>
                <span className={styles.approvalDate}>{item.createdAt ?? '—'}</span>
              </div>
              <p className={styles.approvalTitle}>{item.title ?? `Request #${item.id}`}</p>
              <p className={styles.approvalRequester}>
                Requested by: <strong>{item.requester ?? '—'}</strong>
              </p>
              <div className={styles.approvalActions}>
                <PermissionGate permission="approval:approve">
                  <button
                    id={`approval-approve-${item.id ?? i}`}
                    className={styles.approveBtn}
                    onClick={() => handleApprove(item.id)}
                    aria-label={`Approve request ${item.title}`}
                  >
                    ✓ Approve
                  </button>
                </PermissionGate>
                <PermissionGate permission="approval:reject">
                  <button
                    id={`approval-reject-${item.id ?? i}`}
                    className={styles.rejectBtn}
                    onClick={() => handleReject(item.id)}
                    aria-label={`Reject request ${item.title}`}
                  >
                    ✕ Reject
                  </button>
                </PermissionGate>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
