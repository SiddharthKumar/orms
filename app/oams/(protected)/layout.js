'use client';

/**
 * Protected Layout — /[tenant]/(protected)/
 *
 * Route group "(protected)" keeps the folder out of the URL.
 * All pages inside this group are wrapped with:
 *   - AuthGuard (client-side session check + refresh)
 *   - AppShell (Sidebar + Header + content area)
 */

import AuthGuard from '@/components/guards/AuthGuard';
import AppShell from '@/components/layout/AppShell';

export default function ProtectedLayout({ children }) {
  return (
    <AuthGuard>
      <AppShell>
        {children}
      </AppShell>
    </AuthGuard>
  );
}
