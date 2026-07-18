'use client';

/**
 * Header — top navigation bar with user info, notifications, and logout.
 */

import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { useAuth } from '@/hooks/useAuth';
import { useTenant } from '@/hooks/useTenant';
import { useNotification } from '@/hooks/useNotification';
import { selectSidebarCollapsed } from '@/store/slices/menuSlice';
import { TENANT_CONFIG } from '@/config/tenants';
import styles from './layout.module.scss';

export default function Header() {
  const router = useRouter();
  const tenant = useTenant();
  const { user, logout } = useAuth();
  const { notifications } = useNotification();
  const collapsed = useSelector(selectSidebarCollapsed);
  const tenantConfig = TENANT_CONFIG[tenant];
  const unreadCount = notifications.length;

  const handleLogout = async () => {
    await logout();
    router.push(`/${tenant}/login`);
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header
      className={`${styles.header} ${collapsed ? styles.headerCollapsed : ''}`}
      role="banner"
    >
      {/* Page title area */}
      <div className={styles.headerLeft}>
        <div className={styles.tenantBadge}>
          <span className={styles.tenantBadgeText}>
            {tenantConfig?.shortLabel ?? tenant?.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Right actions */}
      <div className={styles.headerRight}>
        {/* Notification bell */}
        <button
          id="header-notifications-btn"
          className={styles.headerIconBtn}
          aria-label={`Notifications (${unreadCount} unread)`}
        >
          <span className={styles.bellIcon} aria-hidden="true">🔔</span>
          {unreadCount > 0 && (
            <span className={styles.notifBadge} aria-live="polite">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {/* User menu */}
        <div className={styles.userMenu}>
          <button
            id="header-user-menu-btn"
            className={styles.userAvatar}
            aria-label="User menu"
            aria-haspopup="true"
          >
            {initials}
          </button>
          <div className={styles.userDropdown}>
            <div className={styles.userDropdownInfo}>
              <span className={styles.userName}>{user?.name ?? 'User'}</span>
              <span className={styles.userEmail}>{user?.email ?? ''}</span>
            </div>
            <div className={styles.userDropdownDivider} role="separator" />
            <button
              id="header-profile-btn"
              className={styles.userDropdownItem}
              onClick={() => router.push(`/${tenant}/profile`)}
            >
              Profile
            </button>
            <button
              id="header-settings-btn"
              className={styles.userDropdownItem}
              onClick={() => router.push(`/${tenant}/settings`)}
            >
              Settings
            </button>
            <div className={styles.userDropdownDivider} role="separator" />
            <button
              id="header-logout-btn"
              className={`${styles.userDropdownItem} ${styles.userDropdownLogout}`}
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
