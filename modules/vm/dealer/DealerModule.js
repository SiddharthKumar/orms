'use client';

/**
 * DealerModule — VM tenant: Dealer management.
 * Loaded via next/dynamic — isolated bundle.
 */

import { useEffect, useState } from 'react';
import PermissionGate from '@/components/ui/PermissionGate';
import DealerService from '@/services/dealerService';
import styles from './dealer.module.scss';

export default function DealerModule() {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    DealerService.getDealers()
      .then((data) => { if (!cancelled) setDealers(data ?? []); })
      .catch(() => { if (!cancelled) setDealers([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className={styles.dealer}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dealers</h1>
          <p className={styles.pageSubtitle}>Manage dealer network</p>
        </div>
        <PermissionGate permission="dealer:create">
          <button id="dealer-add-btn" className={styles.addBtn}>+ Add Dealer</button>
        </PermissionGate>
      </div>

      {loading ? (
        <div className={styles.cardGrid}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={styles.cardSkeleton} aria-busy="true" />
          ))}
        </div>
      ) : dealers.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon} aria-hidden="true">🏢</span>
          <p className={styles.emptyText}>No dealers found.</p>
        </div>
      ) : (
        <div className={styles.cardGrid}>
          {dealers.map((dealer, i) => (
            <div key={dealer.id ?? i} className={styles.dealerCard}>
              <div className={styles.dealerAvatar} aria-hidden="true">
                {dealer.name?.[0] ?? 'D'}
              </div>
              <div className={styles.dealerInfo}>
                <h3 className={styles.dealerName}>{dealer.name}</h3>
                <p className={styles.dealerCode}>{dealer.code}</p>
                <p className={styles.dealerLocation}>{dealer.location}</p>
              </div>
              <div className={styles.dealerActions}>
                <PermissionGate permission="dealer:write">
                  <button
                    id={`dealer-edit-${dealer.id ?? i}`}
                    className={styles.actionBtn}
                    aria-label={`Edit ${dealer.name}`}
                  >
                    Edit
                  </button>
                </PermissionGate>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
