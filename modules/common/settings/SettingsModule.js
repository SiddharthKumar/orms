'use client';

import { useDispatch, useSelector } from 'react-redux';
import { selectTheme, toggleTheme } from '@/store/slices/uiSlice';
import { THEMES } from '@/config/constants';
import styles from './settings.module.scss';

export default function SettingsModule() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  return (
    <div className={styles.settings}>
      <h1 className={styles.pageTitle}>Settings</h1>

      <div className={styles.settingsCard}>
        <h2 className={styles.sectionTitle}>Appearance</h2>

        <div className={styles.settingRow} id="setting-theme">
          <div>
            <p className={styles.settingLabel}>Theme</p>
            <p className={styles.settingDesc}>
              Choose between dark and light mode
            </p>
          </div>
          <button
            id="settings-theme-toggle"
            className={styles.themeToggle}
            onClick={() => dispatch(toggleTheme())}
            aria-pressed={theme === THEMES.DARK}
            aria-label="Toggle theme"
          >
            <span className={styles.themeIcon}>
              {theme === THEMES.DARK ? '🌙' : '☀️'}
            </span>
            <span className={styles.themeLabel}>
              {theme === THEMES.DARK ? 'Dark' : 'Light'}
            </span>
          </button>
        </div>
      </div>

      <div className={styles.settingsCard}>
        <h2 className={styles.sectionTitle}>System Information</h2>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Application</span>
            <span className={styles.infoValue}>Samsung RMS Admin Portal</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Version</span>
            <span className={styles.infoValue}>1.0.0</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Framework</span>
            <span className={styles.infoValue}>Next.js 16</span>
          </div>
        </div>
      </div>
    </div>
  );
}
