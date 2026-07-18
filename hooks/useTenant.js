'use client';

/**
 * useTenant — extracts the active tenant from the current URL pathname.
 *
 * Returns the lowercase tenant id (vm | oams | srms) or null.
 */

import { usePathname } from 'next/navigation';
import { isValidTenant } from '@/config/tenants';

/**
 * @returns {string | null} Active tenant id
 */
export function useTenant() {
  const pathname = usePathname();
  const segment = pathname?.split('/').filter(Boolean)[0] ?? null;
  return segment && isValidTenant(segment) ? segment : null;
}
