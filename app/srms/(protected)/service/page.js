'use client';

/**
 * Service Page — /srms/service
 *
 * SRMS-tenant specific page. Uses next/dynamic to avoid bundling
 * ServiceModule for VM/OAMS users.
 */

import dynamic from 'next/dynamic';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const ServiceModule = dynamic(
  () => import('@/modules/srms/service/ServiceModule'),
  {
    ssr: false,
    loading: () => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <LoadingSpinner size="lg" />
      </div>
    ),
  }
);

export default function ServicePage() {
  return <ServiceModule />;
}
