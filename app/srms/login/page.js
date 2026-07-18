/**
 * Login Page — /[tenant]/login
 *
 * Public route: renders LoginModule without any auth guard.
 * Proxy.js already redirects authenticated users to /[tenant]/dashboard.
 */

import LoginModule from '@/modules/common/login/LoginModule';

export const metadata = {
  title: 'Sign In — Samsung RMS',
};

export default function LoginPage() {
  return <LoginModule />;
}
