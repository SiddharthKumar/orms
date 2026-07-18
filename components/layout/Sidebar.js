'use client';

/**
 * Sidebar — dynamic, permission-filtered navigation sidebar.
 *
 * Renders menu items fetched from the backend.
 * No hardcoded navigation items.
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMenu } from '@/hooks/useMenu';
import { useTenant } from '@/hooks/useTenant';
import { TENANT_CONFIG } from '@/config/tenants';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import styles from './layout.module.scss';

// ---------------------------------------------------------------------------
// Icon Map — maps icon names from backend to emoji/characters
// ---------------------------------------------------------------------------
const ICON_MAP = {
  dashboard: '⬡',
  inventory: '📦',
  dealer: '🏢',
  orders: '📋',
  approval: '✅',
  repair: '🔧',
  service: '⚙',
  profile: '👤',
  settings: '⚙',
  default: '◆',
};

function getIcon(name) {
  return ICON_MAP[name?.toLowerCase()] ?? ICON_MAP.default;
}

// ---------------------------------------------------------------------------
// SidebarItem
// ---------------------------------------------------------------------------
function SidebarItem({ item, collapsed, tenant }) {
  const pathname = usePathname();
  const href = item.path 
    ? (item.path.startsWith('/') ? item.path : `/${tenant}/${item.path}`) 
    : `/${tenant}/${item.id ?? item.key}`;
  const isActive = pathname === href || pathname.startsWith(href + '/');

  return (
    <li>
      <Link
        href={href}
        id={`nav-${item.key}`}
        className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
        title={collapsed ? item.label : undefined}
      >
        <span className={styles.navIcon} aria-hidden="true">
          {getIcon(item.icon ?? item.key)}
        </span>
        {!collapsed && (
          <span className={styles.navLabel}>{item.label}</span>
        )}
        {isActive && <span className={styles.navActiveDot} aria-hidden="true" />}
      </Link>
    </li>
  );
}

// ---------------------------------------------------------------------------
// Sidebar
// ---------------------------------------------------------------------------
export default function Sidebar() {
  const tenant = useTenant();
  const { items, isLoading, collapsed, toggle } = useMenu({ autoFetch: true });
  const tenantConfig = TENANT_CONFIG[tenant];

  return (
    <aside
      className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''}`}
      aria-label="Main navigation"
    >
      {/* Brand */}
      <div className={styles.sidebarBrand}>
        <div className={styles.brandLogo} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#1428A0"/>
            <text x="14" y="20" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">S</text>
          </svg>
        </div>
        {!collapsed && (
          <div className={styles.brandText}>
            <span className={styles.brandName}>Samsung</span>
            <span className={styles.brandTenant}>{tenantConfig?.label ?? tenant?.toUpperCase()}</span>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className={styles.sidebarDivider} role="separator" />

      {/* Navigation */}
      <nav className={styles.sidebarNav}>
        {isLoading ? (
          <div className={styles.navLoading}>
            <LoadingSpinner size="sm" />
          </div>
        ) : (
          <ul className={styles.navList} role="list">
            {items.map((item) => (
              <SidebarItem
                key={item.key ?? item.id}
                item={item}
                collapsed={collapsed}
                tenant={tenant}
              />
            ))}
          </ul>
        )}
      </nav>

      {/* Collapse toggle */}
      <button
        id="sidebar-collapse-toggle"
        className={styles.collapseToggle}
        onClick={toggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <span aria-hidden="true">{collapsed ? '›' : '‹'}</span>
      </button>
    </aside>
  );
}
