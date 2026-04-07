import React from 'react';
import styles from './Badge.module.css';

export interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
  onRemove?: () => void;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  onRemove,
}) => {
  if (dot) {
    return <span className={[styles.dot, styles[variant]].join(' ')} aria-hidden="true" />;
  }

  return (
    <span className={[styles.badge, styles[variant], styles[size]].join(' ')}>
      {children}
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          onClick={onRemove}
          aria-label="Remove"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <path d="M8.5 1.5L1.5 8.5M1.5 1.5L8.5 8.5"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      )}
    </span>
  );
};