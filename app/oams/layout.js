/**
 * OAMS Tenant Layout
 *
 * Sets OAMS metadata.
 * Does NOT render AppShell — only the (protected) sub-layout does.
 */

import { TENANT_CONFIG } from '@/config/tenants';

const config = TENANT_CONFIG['oams'];

export const metadata = {
  title: `Samsung RMS — ${config.label}`,
  description: `${config.label} Admin Portal`,
};

export default function OAMSLayout({ children }) {
  return <>{children}</>;
}
