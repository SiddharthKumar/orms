'use client';

/**
 * LoadingSpinner — reusable animated spinner component.
 */

import styles from './ui.module.scss';

/**
 * @param {{
 *   size?: 'sm' | 'md' | 'lg',
 *   className?: string,
 *   label?: string,
 * }} props
 */
export default function LoadingSpinner({ size = 'md', className = '', label = 'Loading...' }) {
  return (
    <div
      className={`${styles.spinnerWrapper} ${styles[`spinner--${size}`]} ${className}`}
      role="status"
      aria-label={label}
    >
      <div className={styles.spinner} />
      {label && <span className={styles.srOnly}>{label}</span>}
    </div>
  );
}
