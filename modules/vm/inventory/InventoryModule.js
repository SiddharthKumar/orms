'use client';

/**
 * InventoryModule — VM tenant: Inventory management.
 * Loaded via next/dynamic — never bundled for OAMS/SRMS users.
 */

import { useEffect, useState } from 'react';
import PermissionGate from '@/components/ui/PermissionGate';
import InventoryService from '@/services/inventoryService';
import styles from './inventory.module.scss';

export default function InventoryModule() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;
    InventoryService.getInventory()
      .then((data) => { if (!cancelled) setItems(data ?? []); })
      .catch(() => { if (!cancelled) setItems([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const filtered = items.filter(
    (item) =>
      !search ||
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.sku?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.inventory}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Inventory</h1>
          <p className={styles.pageSubtitle}>Manage vehicle inventory records</p>
        </div>
        <PermissionGate permission="inventory:create">
          <button id="inventory-add-btn" className={styles.addBtn}>
            + Add Item
          </button>
        </PermissionGate>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrapper}>
          <span className={styles.searchIcon} aria-hidden="true">🔍</span>
          <input
            id="inventory-search"
            type="search"
            className={styles.searchInput}
            placeholder="Search inventory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search inventory"
          />
        </div>
      </div>

      <div className={styles.tableWrapper}>
        {loading ? (
          <div className={styles.loadingState} aria-busy="true" aria-label="Loading inventory">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className={styles.rowSkeleton} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">📦</span>
            <p className={styles.emptyText}>
              {search ? 'No matching inventory items.' : 'No inventory items found.'}
            </p>
          </div>
        ) : (
          <table className={styles.table} role="grid">
            <thead>
              <tr>
                <th scope="col">SKU</th>
                <th scope="col">Name</th>
                <th scope="col">Category</th>
                <th scope="col">Stock</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <tr key={item.id ?? i} className={styles.tableRow}>
                  <td className={styles.tdMono}>{item.sku ?? '—'}</td>
                  <td>{item.name ?? '—'}</td>
                  <td>{item.category ?? '—'}</td>
                  <td>{item.stock ?? '—'}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[`badge--${item.status?.toLowerCase()}`]}`}>
                      {item.status ?? '—'}
                    </span>
                  </td>
                  <td>
                    <PermissionGate permission="inventory:write">
                      <button
                        id={`inventory-edit-${item.id ?? i}`}
                        className={styles.actionBtn}
                        aria-label={`Edit ${item.name}`}
                      >
                        Edit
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
