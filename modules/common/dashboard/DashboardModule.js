'use client';

/**
 * DashboardModule — common dashboard for all tenants.
 * Displays KPI stats and recent activity.
 */

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTenant } from '@/hooks/useTenant';
import { TENANT_CONFIG } from '@/config/tenants';
import DashboardService from '@/services/dashboardService';
import styles from './dashboard.module.scss';

// ---------------------------------------------------------------------------
// StatCard component
// ---------------------------------------------------------------------------
function StatCard({ label, value, trend, icon, color }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statIcon} style={{ background: color }} aria-hidden="true">
        {icon}
      </div>
      <div className={styles.statBody}>
        <p className={styles.statLabel}>{label}</p>
        <p className={styles.statValue}>{value ?? '—'}</p>
        {trend !== undefined && (
          <p className={`${styles.statTrend} ${trend >= 0 ? styles.trendUp : styles.trendDown}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </p>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Default/fallback stats when backend not connected
// ---------------------------------------------------------------------------
const FALLBACK_STATS = [
  { label: 'Total Records', value: '—', trend: null, icon: '📊', color: 'rgba(20,40,160,0.3)' },
  { label: 'Active Sessions', value: '—', trend: null, icon: '🟢', color: 'rgba(34,197,94,0.2)' },
  { label: 'Pending Tasks', value: '—', trend: null, icon: '⏳', color: 'rgba(245,158,11,0.2)' },
  { label: 'Completed Today', value: '—', trend: null, icon: '✅', color: 'rgba(0,180,216,0.2)' },
];

// ---------------------------------------------------------------------------
// DashboardModule
// ---------------------------------------------------------------------------
export default function DashboardModule() {
  const { user } = useAuth();
  const tenant = useTenant();
  const tenantConfig = TENANT_CONFIG[tenant];
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [statsData, activityData] = await Promise.all([
          DashboardService.getStats(),
          DashboardService.getRecentActivity(),
        ]);
        if (!cancelled) {
          setStats(statsData?.cards ?? FALLBACK_STATS);
          setActivity(activityData ?? []);
        }
      } catch {
        // Use fallback stats — backend may not be connected
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [tenant]);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className={styles.dashboard}>
      {/* Hero */}
      <div className={styles.dashboardHero}>
        <div>
          <h1 className={styles.dashboardGreeting}>
            {greeting}, {user?.name?.split(' ')[0] ?? 'User'} 👋
          </h1>
          <p className={styles.dashboardSubtitle}>
            Welcome to the {tenantConfig?.label ?? 'RMS'} Dashboard
          </p>
        </div>
        <div className={styles.dashboardDate}>
          <p className={styles.dateText}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {loading
          ? Array.from({ length: 4 }, (_, i) => (
              <div key={i} className={styles.statCardSkeleton} aria-busy="true" aria-label="Loading" />
            ))
          : stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
      </div>

      {/* Recent Activity */}
      <div className={styles.activitySection}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>
        {activity.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">📭</span>
            <p className={styles.emptyText}>No recent activity to display.</p>
          </div>
        ) : (
          <ul className={styles.activityList} role="list">
            {activity.map((item, i) => (
              <li key={i} className={styles.activityItem}>
                <span className={styles.activityDot} aria-hidden="true" />
                <div className={styles.activityContent}>
                  <p className={styles.activityMsg}>{item.message}</p>
                  <p className={styles.activityTime}>{item.timestamp}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
