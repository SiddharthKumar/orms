'use client';

/**
 * Error Page — /[tenant]/(protected)/*
 *
 * Catches runtime errors in protected routes.
 * Must be a Client Component.
 */

import { useEffect } from 'react';

export default function ProtectedError({ error, reset }) {
  useEffect(() => {
    console.error('[Samsung RMS] Protected route error:', error);
  }, [error]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        gap: '1.25rem',
        color: 'oklch(0.985 0 0)',
        fontFamily: 'var(--font-inter, system-ui, sans-serif)',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <div style={{ fontSize: '4rem', lineHeight: 1 }}>⚠️</div>
      <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>
        Something went wrong
      </h2>
      <p style={{ fontSize: '0.95rem', color: 'oklch(0.708 0 0)', maxWidth: '420px' }}>
        {error?.message ?? 'An unexpected error occurred. Please try again.'}
      </p>
      <button
        id="error-retry-btn"
        onClick={reset}
        style={{
          padding: '0.75rem 1.5rem',
          background: '#1428A0',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontWeight: 600,
          fontSize: '0.95rem',
          cursor: 'pointer',
          marginTop: '0.5rem',
        }}
      >
        Try Again
      </button>
    </div>
  );
}
