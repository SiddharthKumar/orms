'use client';

/**
 * SignupModule — common signup page for all tenants.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTenant } from '@/hooks/useTenant';
import { TENANT_CONFIG } from '@/config/tenants';
import AuthService from '@/services/authService';
import { sha256 } from '@/core/utils/crypto';
import styles from '../login/login.module.scss'; // Reuse login styles

export default function SignupModule() {
  const router = useRouter();
  const tenant = useTenant();
  const tenantConfig = TENANT_CONFIG[tenant];

  const [form, setForm] = useState({ name: '', username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setError(null);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.username.trim() || !form.password.trim()) return;

    setIsLoading(true);
    try {
      // Step 1: Hash the password once (Hash1) for registration
      const hash1 = await sha256(form.password);

      // Call API
      await AuthService.registerUser(tenant, {
        name: form.name,
        username: form.username,
        password: hash1, // Send hashed password
      });

      setSuccess(true);
      setTimeout(() => {
        router.push(`/${tenant}/login`);
      }, 2000);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to register');
    } finally {
      setIsLoading(false);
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
            <p className={styles.loginSubtitle}>{tenantConfig?.label ?? 'Admin Portal'} - Sign Up</p>
          </div>
        </div>

        {/* Card */}
        <div className={styles.loginCard}>
          <div className={styles.loginCardHeader}>
            <h2 className={styles.loginCardTitle}>Create Account</h2>
            <p className={styles.loginCardDesc}>
              Register a new user for {tenantConfig?.shortLabel ?? tenant?.toUpperCase()}
            </p>
          </div>

          {success ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <h3 style={{ color: 'var(--color-success)', marginBottom: '1rem' }}>Success!</h3>
              <p>Your account has been created. Redirecting to login...</p>
            </div>
          ) : (
            <form
              id="signup-form"
              className={styles.loginForm}
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Error */}
              {error && (
                <div
                  className={styles.loginError}
                  role="alert"
                >
                  <span aria-hidden="true">⚠</span>
                  {error}
                </div>
              )}

              {/* Name */}
              <div className={styles.formField}>
                <label htmlFor="signup-name" className={styles.formLabel}>Full Name</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputIcon} aria-hidden="true">📝</span>
                  <input
                    id="signup-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={styles.formInput}
                    placeholder="Enter full name"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Username */}
              <div className={styles.formField}>
                <label htmlFor="signup-username" className={styles.formLabel}>Username</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputIcon} aria-hidden="true">👤</span>
                  <input
                    id="signup-username"
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    className={styles.formInput}
                    placeholder="Choose a username"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password */}
              <div className={styles.formField}>
                <label htmlFor="signup-password" className={styles.formLabel}>Password</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputIcon} aria-hidden="true">🔒</span>
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className={styles.formInput}
                    placeholder="Create a password"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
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
                className={styles.loginBtn}
                disabled={isLoading || !form.name || !form.username || !form.password}
              >
                {isLoading ? (
                  <span className={styles.loginBtnLoading}>
                    <span className={styles.btnSpinner} aria-hidden="true" />
                    Registering...
                  </span>
                ) : (
                  'Sign Up'
                )}
              </button>
            </form>
          )}

          <div className={styles.loginFooter}>
            <p className={styles.loginFooterText}>
              Already have an account? <Link href={`/${tenant}/login`} style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>Sign In</Link>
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
