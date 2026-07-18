'use client';

/**
 * OrdersModule — OAMS tenant: Order management.
 * Loaded via next/dynamic — isolated bundle.
 */

import { useEffect, useState } from 'react';
import PermissionGate from '@/components/ui/PermissionGate';
import OrdersService from '@/services/ordersService';
import styles from './orders.module.scss';

const STATUS_CLASS = {
  pending: 'pending',
  processing: 'processing',
  completed: 'completed',
  cancelled: 'cancelled',
};

export default function OrdersModule() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    OrdersService.getOrders()
      .then((data) => { if (!cancelled) setOrders(data ?? []); })
      .catch(() => { if (!cancelled) setOrders([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className={styles.orders}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Orders</h1>
          <p className={styles.pageSubtitle}>Manage and track order lifecycle</p>
        </div>
        <PermissionGate permission="orders:create">
          <button id="orders-new-btn" className={styles.addBtn}>+ New Order</button>
        </PermissionGate>
      </div>

      <div className={styles.tableWrapper}>
        {loading ? (
          <div className={styles.loadingState} aria-busy="true">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className={styles.rowSkeleton} />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">📋</span>
            <p className={styles.emptyText}>No orders found.</p>
          </div>
        ) : (
          <table className={styles.table} role="grid">
            <thead>
              <tr>
                <th scope="col">Order #</th>
                <th scope="col">Customer</th>
                <th scope="col">Date</th>
                <th scope="col">Amount</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => (
                <tr key={order.id ?? i} className={styles.tableRow}>
                  <td className={styles.tdMono}>#{order.orderNumber ?? order.id}</td>
                  <td>{order.customer ?? '—'}</td>
                  <td>{order.date ?? '—'}</td>
                  <td>{order.amount ? `₩${Number(order.amount).toLocaleString()}` : '—'}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[`badge--${STATUS_CLASS[order.status?.toLowerCase()] ?? 'pending'}`]}`}>
                      {order.status ?? '—'}
                    </span>
                  </td>
                  <td>
                    <PermissionGate permission="orders:write">
                      <button
                        id={`order-view-${order.id ?? i}`}
                        className={styles.actionBtn}
                        aria-label={`View order ${order.orderNumber}`}
                      >
                        View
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
