'use client';

/**
 * AppShell — authenticated app chrome: Sidebar + Header + Content area.
 */

import Sidebar from './Sidebar';
import Header from './Header';
import { useSelector } from 'react-redux';
import { selectSidebarCollapsed } from '@/store/slices/menuSlice';
import styles from './layout.module.scss';

/**
 * @param {{ children: React.ReactNode }} props
 */
export default function AppShell({ children }) {
  const collapsed = useSelector(selectSidebarCollapsed);

  return (
    <div className={`${styles.appShell} ${collapsed ? styles.appShellCollapsed : ''}`}>
      <Sidebar />
      <div className={styles.appMain}>
        <Header />
        <main className={styles.appContent} id="main-content" role="main">
          {children}
        </main>
      </div>
    </div>
  );
}
