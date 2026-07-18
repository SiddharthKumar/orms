'use client';

/**
 * AuthGuard — client-side session protection.
 *
 * Checks if the current tenant has an in-memory access token.
 * If not, attempts to restore the session via refresh before redirecting.
 *
 * This is a safety net — proxy.js handles the primary redirect.
 * AuthGuard handles the case where the page loads client-side
 * after the access token has expired.
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import AuthManager from '@/core/auth/AuthManager';
import { useTenant } from '@/hooks/useTenant';
import { selectIsAuthenticated } from '@/store/slices/authSlice';
import { useSelector } from 'react-redux';
import { LOGIN_REDIRECT } from '@/config/routes';

/**
 * @param {{ children: React.ReactNode }} props
 */
export default function AuthGuard({ children }) {
  const tenant = useTenant();
  const router = useRouter();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!tenant) {
      setIsChecking(false);
      return;
    }

    // If Redux says authenticated AND we have a token in memory → OK
    if (isAuthenticated && AuthManager.isAuthenticated(tenant)) {
      setIsChecking(false);
      return;
    }

    // If Redux says not authenticated, try to refresh
    if (!AuthManager.isAuthenticated(tenant)) {
      const attemptRefresh = async () => {
        try {
          const { default: AuthService } = await import('@/services/authService');
          const { loginSuccess } = await import('@/store/slices/authSlice');
          const dispatch = window.__rmsDispatch;

          const newToken = await AuthService.refresh(tenant);
          AuthManager.storeSession(tenant, newToken);

          if (dispatch) {
            // Minimal refresh — user data should already be in Redux
            dispatch(loginSuccess({ user: {}, permissions: [] }));
          }
        } catch {
          // Refresh failed → redirect to login
          router.replace(LOGIN_REDIRECT[tenant] ?? `/${tenant}/login`);
        } finally {
          setIsChecking(false);
        }
      };

      attemptRefresh();
    } else {
      setIsChecking(false);
    }
  }, [tenant, isAuthenticated, router]);

  if (isChecking) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: 'var(--color-bg)',
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            border: '3px solid rgba(255,255,255,0.1)',
            borderTopColor: 'var(--color-primary)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
      </div>
    );
  }

  return children;
}
