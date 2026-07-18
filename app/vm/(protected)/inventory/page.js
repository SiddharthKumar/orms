'use client';

/**
 * Inventory Page — /vm/inventory
 *
 * VM-tenant specific page. Uses next/dynamic to avoid bundling
 * InventoryModule for OAMS/SRMS users.
 */

import dynamic from 'next/dynamic';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const InventoryModule = dynamic(
  () => import('@/modules/vm/inventory/InventoryModule'),
  {
    ssr: false,
    loading: () => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <LoadingSpinner size="lg" />
      </div>
    ),
  }
);

export default function InventoryPage() {
  return <InventoryModule />;
}
