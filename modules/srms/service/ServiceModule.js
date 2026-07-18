'use client';

/**
 * ServiceModule — SRMS tenant: Service request management.
 */

import { useEffect, useState } from 'react';
import PermissionGate from '@/components/ui/PermissionGate';
import ServiceService from '@/services/serviceService';
import styles from './service.module.scss';

export default function ServiceModule() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    ServiceService.getServiceRequests()
      .then((data) => { if (!cancelled) setRequests(data ?? []); })
      .catch(() => { if (!cancelled) setRequests([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className={styles.service}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Service Requests</h1>
          <p className={styles.pageSubtitle}>Customer service request management</p>
        </div>
        <PermissionGate permission="service:create">
          <button id="service-new-btn" className={styles.addBtn}>+ New Request</button>
        </PermissionGate>
      </div>

      <div className={styles.tableWrapper}>
        {loading ? (
          <div className={styles.loadingState} aria-busy="true">
            {Array.from({ length: 5 }, (_, i) => <div key={i} className={styles.rowSkeleton} />)}
          </div>
        ) : requests.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">⚙</span>
            <p className={styles.emptyText}>No service requests found.</p>
          </div>
        ) : (
          <table className={styles.table} role="grid">
            <thead>
              <tr>
                <th scope="col">SR #</th>
                <th scope="col">Title</th>
                <th scope="col">Customer</th>
                <th scope="col">Priority</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req, i) => (
                <tr key={req.id ?? i} className={styles.tableRow}>
                  <td className={styles.tdMono}>#{req.srNumber ?? req.id}</td>
                  <td>{req.title ?? '—'}</td>
                  <td>{req.customer ?? '—'}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[`priority--${req.priority?.toLowerCase() ?? 'normal'}`]}`}>
                      {req.priority ?? '—'}
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.badge} ${styles[`status--${req.status?.toLowerCase() ?? 'open'}`]}`}>
                      {req.status ?? '—'}
                    </span>
                  </td>
                  <td>
                    <PermissionGate permission="service:write">
                      <button id={`service-view-${req.id ?? i}`} className={styles.actionBtn}>
                        Manage
                      </button>
                    </PermissionGate>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
