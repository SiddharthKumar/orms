/**
 * VM Tenant Layout
 *
 * Sets VM metadata.
 * Does NOT render AppShell — only the (protected) sub-layout does.
 */

import { TENANT_CONFIG } from '@/config/tenants';

const config = TENANT_CONFIG['vm'];

export const metadata = {
  title: `Samsung RMS — ${config.label}`,
  description: `${config.label} Admin Portal`,
};

export default function VMLayout({ children }) {
  return <>{children}</>;
}
