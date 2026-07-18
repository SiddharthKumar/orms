'use client';

/**
 * Repair Page — /srms/repair
 *
 * SRMS-tenant specific page. Uses next/dynamic to avoid bundling
 * RepairModule for VM/OAMS users.
 */

import dynamic from 'next/dynamic';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const RepairModule = dynamic(
  () => import('@/modules/srms/repair/RepairModule'),
  {
    ssr: false,
    loading: () => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <LoadingSpinner size="lg" />
      </div>
    ),
  }
);

export default function RepairPage() {
  return <RepairModule />;
}
