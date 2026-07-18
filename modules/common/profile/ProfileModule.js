'use client';

import { useAuth } from '@/hooks/useAuth';
import styles from './profile.module.scss';

export default function ProfileModule() {
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className={styles.profile}>
      <h1 className={styles.pageTitle}>Profile</h1>

      <div className={styles.profileCard}>
        <div className={styles.avatarSection}>
          <div className={styles.avatar} id="profile-avatar" aria-label="User avatar">
            {initials}
          </div>
          <div className={styles.userInfo}>
            <h2 className={styles.userName}>{user?.name ?? 'User'}</h2>
            <p className={styles.userEmail}>{user?.email ?? '—'}</p>
            <p className={styles.userRole}>{user?.role ?? '—'}</p>
          </div>
        </div>

        <div className={styles.detailsGrid}>
          {[
            { label: 'Full Name', value: user?.name },
            { label: 'Email', value: user?.email },
            { label: 'Employee ID', value: user?.employeeId },
            { label: 'Department', value: user?.department },
            { label: 'Role', value: user?.role },
            { label: 'Last Login', value: user?.lastLogin },
          ].map(({ label, value }) => (
            <div key={label} className={styles.detailItem}>
              <span className={styles.detailLabel}>{label}</span>
              <span className={styles.detailValue}>{value ?? '—'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
