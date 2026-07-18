/**
 * Profile Page — /[tenant]/profile
 * Renders the shared ProfileModule for all tenants.
 */

import ProfileModule from '@/modules/common/profile/ProfileModule';

export const metadata = {
  title: 'Profile — Samsung RMS',
};

export default function ProfilePage() {
  return <ProfileModule />;
}
