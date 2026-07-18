'use client';

/**
 * Approval Page — /oams/approval
 *
 * OAMS-tenant specific page. Uses next/dynamic to avoid bundling
 * ApprovalModule for VM/SRMS users.
 */

import dynamic from 'next/dynamic';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const ApprovalModule = dynamic(
  () => import('@/modules/oams/approval/ApprovalModule'),
  {
    ssr: false,
    loading: () => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <LoadingSpinner size="lg" />
      </div>
    ),
  }
);

export default function ApprovalPage() {
  return <ApprovalModule />;
}
