'use client';

/**
 * Orders Page — /oams/orders
 *
 * OAMS-tenant specific page. Uses next/dynamic to avoid bundling
 * OrdersModule for VM/SRMS users.
 */

import dynamic from 'next/dynamic';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const OrdersModule = dynamic(
  () => import('@/modules/oams/orders/OrdersModule'),
  {
    ssr: false,
    loading: () => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <LoadingSpinner size="lg" />
      </div>
    ),
  }
);

export default function OrdersPage() {
  return <OrdersModule />;
}
