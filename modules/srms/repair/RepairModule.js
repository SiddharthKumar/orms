'use client';

/**
 * RepairModule — SRMS tenant: Repair management.
 */

import { useEffect, useState } from 'react';
import PermissionGate from '@/components/ui/PermissionGate';
import RepairService from '@/services/repairService';
import styles from './repair.module.scss';

export default function RepairModule() {
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    RepairService.getRepairs()
      .then((data) => { if (!cancelled) setRepairs(data ?? []); })
      .catch(() => { if (!cancelled) setRepairs([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className={styles.repair}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Repair Orders</h1>
          <p className={styles.pageSubtitle}>Track and manage device repair workflows</p>
        </div>
        <PermissionGate permission="repair:create">
          <button id="repair-new-btn" className={styles.addBtn}>+ New Repair</button>
        </PermissionGate>
      </div>

      <div className={styles.tableWrapper}>
        {loading ? (
          <div className={styles.loadingState} aria-busy="true">
            {Array.from({ length: 5 }, (_, i) => <div key={i} className={styles.rowSkeleton} />)}
          </div>
        ) : repairs.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">🔧</span>
            <p className={styles.emptyText}>No repair orders found.</p>
          </div>
        ) : (
          <table className={styles.table} role="grid">
            <thead>
              <tr>
                <th scope="col">Repair #</th>
                <th scope="col">Device</th>
                <th scope="col">Customer</th>
                <th scope="col">Technician</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {repairs.map((repair, i) => (
                <tr key={repair.id ?? i} className={styles.tableRow}>
                  <td className={styles.tdMono}>#{repair.repairNumber ?? repair.id}</td>
                  <td>{repair.device ?? '—'}</td>
                  <td>{repair.customer ?? '—'}</td>
                  <td>{repair.technician ?? '—'}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[`badge--${repair.status?.toLowerCase()?.replace(' ', '-') ?? 'pending'}`]}`}>
                      {repair.status ?? '—'}
                    </span>
                  </td>
                  <td>
                    <PermissionGate permission="repair:write">
                      <button id={`repair-edit-${repair.id ?? i}`} className={styles.actionBtn}>
                        Update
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
