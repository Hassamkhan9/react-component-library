import React from 'react';
import styles from './Spinner.module.css';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  fullPage?: boolean;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color,
  fullPage = false,
}) => {
  const spinner = (
    <div
      className={[styles.spinner, styles[size]].join(' ')}
      style={color ? { borderColor: `${color}33`, borderTopColor: color } : undefined}
      role="status"
      aria-label="Loading"
    />
  );

  if (fullPage) {
    return (
      <div className={styles.overlay}>
        {spinner}
      </div>
    );
  }

  return spinner;
};