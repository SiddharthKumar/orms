'use client';

/**
 * Global Not Found — app/not-found.js
 * Shown when a route doesn't exist.
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function GlobalNotFound() {
  const pathname = usePathname();
  const tenant = pathname?.split('/')[1] || 'vm';
  const dashboardHref = `/${tenant}/dashboard`;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: '1.5rem',
        background: 'oklch(0.145 0 0)',
        color: 'oklch(0.985 0 0)',
        fontFamily: 'var(--font-inter, system-ui, sans-serif)',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <div style={{ fontSize: '5rem', lineHeight: 1 }}>🔍</div>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'oklch(0.985 0 0)' }}>
        404
      </h1>
      <p style={{ fontSize: '1.1rem', color: 'oklch(0.708 0 0)', maxWidth: '400px' }}>
        The page you are looking for doesn&apos;t exist or you don&apos;t have permission to access it.
      </p>
      <Link
        href={dashboardHref}
        id="not-found-back-btn"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.75rem 1.5rem',
          background: '#1428A0',
          color: '#fff',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '0.95rem',
          marginTop: '0.5rem',
          transition: 'opacity 0.2s',
        }}
      >
        ← Back to Dashboard
      </Link>
    </div>
  );
}
