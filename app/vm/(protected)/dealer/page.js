'use client';

/**
 * Dealer Page — /vm/dealer
 *
 * VM-tenant specific page. Uses next/dynamic to avoid bundling
 * DealerModule for OAMS/SRMS users.
 */

import dynamic from 'next/dynamic';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const DealerModule = dynamic(
  () => import('@/modules/vm/dealer/DealerModule'),
  {
    ssr: false,
    loading: () => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <LoadingSpinner size="lg" />
      </div>
    ),
  }
);

export default function DealerPage() {
  return <DealerModule />;
}
