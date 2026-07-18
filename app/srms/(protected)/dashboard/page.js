/**
 * Dashboard Page — /[tenant]/dashboard
 * Renders the shared DashboardModule for all tenants.
 */

import DashboardModule from '@/modules/common/dashboard/DashboardModule';

export const metadata = {
  title: 'Dashboard — Samsung RMS',
};

export default function DashboardPage() {
  return <DashboardModule />;
}
