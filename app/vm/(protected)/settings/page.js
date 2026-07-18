/**
 * Settings Page — /[tenant]/settings
 * Renders the shared SettingsModule for all tenants.
 */

import SettingsModule from '@/modules/common/settings/SettingsModule';

export const metadata = {
  title: 'Settings — Samsung RMS',
};

export default function SettingsPage() {
  return <SettingsModule />;
}
