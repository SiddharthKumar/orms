'use client';

/**
 * LoginModule — common login page for all tenants.
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useTenant } from '@/hooks/useTenant';
import { useMenu } from '@/hooks/useMenu';
import { POST_LOGIN_REDIRECT } from '@/config/routes';
import { TENANT_CONFIG } from '@/config/tenants';
import AuthService from '@/services/authService';
import { sha256 } from '@/core/utils/crypto';
import styles from './login.module.scss';

export default function LoginModule() {
  const router = useRouter();
  const tenant = useTenant();
  const { login, isLoading, error, clearError } = useAuth();
  const { fetchMenu } = useMenu();
  const tenantConfig = TENANT_CONFIG[tenant];

  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [saltkey, setSaltkey] = useState(null);
  const [appTokenLoading, setAppTokenLoading] = useState(true);

  // Fetch App Token & Saltkey on mount
  useEffect(() => {
    let mounted = true;
    const fetchSalt = async () => {
      try {
        const credentials = {
          username: `${tenant?.toUpperCase()}_User`,
          password: `${tenant?.toLowerCase()}_password`,
        };
        const data = await AuthService.getAppToken(tenant, credentials);
        if (mounted) {
          setSaltkey(data.saltkey);
        }
      } catch (err) {
        console.error('Failed to get App Token:', err);
      } finally {
        if (mounted) setAppTokenLoading(false);
      }
    };
    if (tenant) fetchSalt();
    return () => { mounted = false; };
  }, [tenant]);

  const handleChange = (e) => {
    clearError();
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username.trim() || !form.password.trim() || !saltkey) return;

    try {
      // Step 1: Hash the password
      const hash1 = await sha256(form.password);
      // Step 2: Append salt and hash again
      const hash2 = await sha256(hash1 + saltkey);

      await login({ username: form.username, password: hash2 });
      await fetchMenu();
      router.push(POST_LOGIN_REDIRECT[tenant] ?? `/${tenant}/dashboard`);
    } catch {
      // Error handled by useAuth
    }
  };

  return (
    <div className={styles.loginPage}>
      {/* Background decoration */}
      <div className={styles.bgDecor} aria-hidden="true">
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgGrid} />
      </div>

      <div className={styles.loginContainer}>
        {/* Brand */}
        <div className={styles.loginBrand}>
          <div className={styles.loginLogo} aria-label="Samsung logo">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="12" fill="#1428A0"/>
              <text x="24" y="34" textAnchor="middle" fill="white" fontSize="22" fontWeight="700">S</text>
            </svg>
          </div>
          <div className={styles.loginBrandText}>
            <h1 className={styles.loginTitle}>Samsung RMS</h1>
            <p className={styles.loginSubtitle}>{tenantConfig?.label ?? 'Admin Portal'}</p>
          </div>
        </div>

        {/* Card */}
        <div className={styles.loginCard}>
          <div className={styles.loginCardHeader}>
            <h2 className={styles.loginCardTitle}>Sign In</h2>
            <p className={styles.loginCardDesc}>
              Enter your credentials to access {tenantConfig?.shortLabel ?? tenant?.toUpperCase()} portal
            </p>
          </div>

          <form
            id="login-form"
            className={styles.loginForm}
            onSubmit={handleSubmit}
            noValidate
          >
            {/* Error */}
            {error && (
              <div
                className={styles.loginError}
                role="alert"
                id="login-error-msg"
              >
                <span aria-hidden="true">⚠</span>
                {error}
              </div>
            )}

            {/* Username */}
            <div className={styles.formField}>
              <label htmlFor="login-username" className={styles.formLabel}>
                Username
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon} aria-hidden="true">👤</span>
                <input
                  id="login-username"
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  className={styles.formInput}
                  placeholder="Enter username"
                  autoComplete="username"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password */}
            <div className={styles.formField}>
              <label htmlFor="login-password" className={styles.formLabel}>
                Password
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon} aria-hidden="true">🔒</span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className={styles.formInput}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  id="login-toggle-password"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  tabIndex={0}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="login-submit-btn"
              className={styles.loginBtn}
              disabled={isLoading || !form.username || !form.password}
            >
              {isLoading ? (
                <span className={styles.loginBtnLoading}>
                  <span className={styles.btnSpinner} aria-hidden="true" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className={styles.loginFooter}>
            <p className={styles.loginFooterText}>
              Don't have an account? <Link href={`/${tenant}/signup`} style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>Sign Up</Link>
            </p>
            <p className={styles.loginFooterText} style={{ marginTop: '8px' }}>
              Tenant: <span className={styles.loginTenantTag}>{tenantConfig?.shortLabel ?? tenant?.toUpperCase()}</span>
            </p>
          </div>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} Samsung Electronics. All rights reserved.
        </p>
      </div>
    </div>
  );
}
